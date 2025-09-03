import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  User,
  UserDocument,
} from './blockchain-monitor/schema/blockchain-user.schema';

@Injectable()
export class AppService {
  /**
   * Constructor that injects the User model.
   * @param userModel The Mongoose model for User.
   */
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  /**
   * Returns a greeting message.
   * @returns A string containing a greeting.
   */
  getHello(): string {
    return 'Hello World!';
  }

  /**
   * Retrieves all users sorted by balance in descending order.
   * @returns A promise that resolves to an array of Users.
   */
  async getUsersSorted(): Promise<User[]> {
    return this.userModel.find().sort({ balance: -1 }).exec();
  }

  /**
   * Retrieves a user profile by username.
   * @param username The username to search for.
   * @returns A promise that resolves to a user document.
   */
  getUserProfile(username: string) {
    return this.userModel.findOne({ username }).exec();
  }
}
