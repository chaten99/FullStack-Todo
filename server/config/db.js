import { connect } from "mongoose";
import { env } from "./env.js";

const connectDB = async () => {
    connect(env.MONGODB_URL)
    .then(()=> console.log('Database connected'))
    .catch((err)=> console.log(`Error connecting Databse: ${err}`));
}

export default connectDB;