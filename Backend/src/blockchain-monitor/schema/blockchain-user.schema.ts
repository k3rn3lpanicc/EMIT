import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

/**
 * Mongoose document type for User.
 */
export type UserDocument = User & Document;

/**
 * User schema representing a blockchain user.
 */
@Schema()
export class User {
  @Prop({ required: true, type: Types.ObjectId })
  _id: Types.ObjectId;

  @Prop({ required: true, unique: true })
  username: string;

  @Prop({ required: true, type: String })
  password: string;

  @Prop({ required: true, unique: true, type: Number })
  portNumber: number;

  @Prop({ required: true, unique: true, type: String })
  rpcUrl: string;

  @Prop({ required: true, default: 0, type: Number })
  balance: number;

  @Prop({ required: true, type: Array })
  solvedChallenges: number[];
}

export const UserSchema = SchemaFactory.createForClass(User);

// Add index for sorting by balance
UserSchema.index({ balance: 1 });
