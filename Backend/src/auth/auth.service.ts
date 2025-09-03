import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  User,
  UserDocument,
} from '../blockchain-monitor/schema/blockchain-user.schema';
import { UserLoginData } from './dtos/userlogin.dto';
import { configDotenv } from 'dotenv';
configDotenv();

@Injectable()
export class AuthService {
  /**
   * Constructor that injects the User model and JwtService.
   * @param userModel The Mongoose model for User.
   * @param jwtService Service for generating JSON web tokens.
   */
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  /**
   * Validates a user by username and password.
   * @param username The user's username.
   * @param password The user's password.
   * @returns The user document if valid, otherwise null.
   */
  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.userModel.findOne({ username }).exec();
    if (user && user.password === password) {
      return user;
    }
    return null;
  }

  /**
   * Generates JWT tokens for a given payload.
   * @param payload The payload for the token.
   * @returns A promise that resolves with an object containing the access token.
   */
  public async generateTokens(payload: any): Promise<{ access_token: string }> {
    const [access_token] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: process.env.SECRET_KEY,
        expiresIn: '30d',
      }),
    ]);
    return {
      access_token,
    };
  }

  /**
   * Logs in a user by validating credentials and generating a token.
   * @param user The login data containing username and password.
   * @returns An object containing user info and access token.
   * @throws UnauthorizedException if credentials are invalid.
   */
  async login(user: UserLoginData) {
    const userObject = await this.validateUser(user.username, user.password);
    if (!userObject) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = {
      username: user.username,
      userId: userObject._id,
    };
    const { access_token } = await this.generateTokens(payload);
    return {
      user: {
        username: user.username,
      },
      access_token,
    };
  }
}
