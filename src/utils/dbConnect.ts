import mongoose from "mongoose";
import dotenv from "dotenv"

dotenv.config()

const mongo_uri = process.env.MONGO_URI!


export async function dbConnect() {
    try {

        if (mongoose.connection.readyState >= 1) {
            console.log("MongoDb Already Connected")
            return
        }

        await mongoose.connect(mongo_uri, {
            dbName: "ai-helper"
        })

    } catch (error: unknown) {

        if (error instanceof Error) {
            console.log("MongoDB connection error ", error.message)
        } else {
            console.log("An unknow error occurred while connecting to MongoDB")
        }
    }
}