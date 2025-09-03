/* eslint-disable prettier/prettier */
import { Injectable, Logger } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { BlockchainUser, pollBalances } from './blockchain-monitor/monitor';
import { configDotenv } from 'dotenv';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  User,
  UserDocument,
} from './blockchain-monitor/schema/blockchain-user.schema';
import { config } from './constants';
configDotenv();

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  /**
   * Constructor that injects the User model.
   * @param userModel The injected Mongoose model for User.
   */
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  /**
   * Extracts the port number from the given RPC string.
   * @param rpc The RPC string in the format 'host:port'.
   * @returns The port number as a number.
   */
  getPort(rpc: string): number {
    return parseInt(rpc.split(':')[rpc.split(':').length - 1], 10);
  }

  /**
   * Retrieves a list of blockchain users configured via environment variables.
   * @returns A promise that resolves to an array of BlockchainUser objects.
   */
  async getUsers(): Promise<BlockchainUser[]> {
    const walletAddress = process.env.WALLET_ADDRESS;
    const rpcs = process.env.PORTS.split(',');
    const users = rpcs.map((rpc) => ({
      walletAddress,
      port: this.getPort(rpc),
      rpcUrl: rpc,
    }));
    return users;
  }

  /**
   * Polls user balances at fixed intervals and updates their records in the database.
   */
  @Interval(30000)
  async handleCron() {
    if (config.isFrozen) {
      return;
    }
    this.logger.debug('Polling user scores');
    const users = await this.getUsers();
    const userBalances = await pollBalances(users);
    this.logger.debug(userBalances);

    // Update each user in the database based on the port number
    for (const user of userBalances) {
      await this.userModel.updateOne(
        { rpcUrl: user.rpcUrl },
        {
          $set: {
            balance: user.balance,
            solvedChallenges: user.solvedChallenges,
          },
        },
      );
    }
  }
}
