import { configDotenv } from "dotenv";

configDotenv();

const conf = {
    PORT : process.env.PORT,
    MONGO_URL: process.env.MONGO_URL,
    JWT_KEY: process.env.JWT_SECRET,
    COOKIE_NAME : process.env.COOKIE_NAME
}



export default conf;