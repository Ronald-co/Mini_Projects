import mongoose from "mongoose";
import {ENV} from "./env.js";

const SERVER_SELECTION_TIMEOUT_MS = 5000;

export async function connectToDb(){
  try {
    await mongoose.connect(ENV.MONGO_URI, {
      serverSelectionTimeoutMS: SERVER_SELECTION_TIMEOUT_MS
    });
    console.log("Database connection successful");
  } catch (error) {
    console.error("Database connection failed");
    throw error;
  }
}



// Call this only when your application terminates
export async function disconnectFromDB() {
  await mongoose.connection.close();
}