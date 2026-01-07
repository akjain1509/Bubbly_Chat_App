import Types = require("mongoose");
import mongoose = require("mongoose");

export interface UserProps extends mongoose.Document {
  email: string;
  password: string;
  name: string;
  avatar: string;
  created: Date;
}

export interface ConversationProps extends mongoose.Document {
  _id: Types.ObjectId;
  type: "direct" | "group";
  name: string;
  participants: Types.ObjectId[];
  lastMessage: Types.ObjectId;
  createdBy: Types.ObjectId;
  avatar: string;
  createdAt: Date;
  updatedAt: Date;
}
