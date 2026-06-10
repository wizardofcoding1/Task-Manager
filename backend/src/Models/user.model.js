import mongoose from "mongoose";


const userSchema = mongoose.Schema({
      username:{
            type : String,
            required : [true, "Username Is Required"],
            unique : true,
            trim: true
      },
      email:{
            type: String,
            required: [true, "Email Is Required"],
            unique: true,
            trim: true,
            lowercase: true
      },
      password:{
            type: String,
            required: [true, "Password Must be Required"]
      }
}, { timestamps: true })


const userModel = mongoose.model("users", userSchema)

export default userModel;
