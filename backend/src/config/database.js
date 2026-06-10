import mongoose from "mongoose";
import config from "./config.js";

async function connectionDB(){
      try{
            await mongoose.connect(
                  config.MONGO_URI,
            );
            console.log("Connected To Database");
      }
      catch(error){
            console.error("Error connecting to the database:", error);
            process.exit(1);
      }
}


export default connectionDB;