import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const MONGODB_URI = process.env.MONGO_URI;

//connecting to the database
async function connectToDB() {
  mongoose.connect(MONGODB_URI);
}

export default connectToDB;