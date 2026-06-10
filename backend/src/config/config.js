import dotenv from 'dotenv';
dotenv.config();

if(!process.env.MONGO_URI){
      throw new Error("MONGO_URI is not defined in the environment variables.");
      process.exit(1);
}
if(!process.env.JWT_SECRET){
      throw new Error("JWT_SECRET is not defined in the environment variables.");
      process.exit(1);
}


const config = {
      MONGO_URI: process.env.MONGO_URI,
      JWT_SECRET: process.env.JWT_SECRET,
      REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET,
}

export default config;
