import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
      {
            title: {
                  type: String,
                  required: [true, "Title is required for task"],
                  trim: true,
            },
            description: {
                  type: String,
                  default: "",
                  trim: true,
            },
            status: {
                  type: String,
                  enum: ["Pending", "Active", "Completed"],
                  default: "Pending",
            },
            userId: {
                  type: mongoose.Schema.Types.ObjectId,
                  ref: "users",
                  required: [true, "User id is required"],
            },
      },
      { timestamps: true }
);

const taskModel = mongoose.model("tasks", taskSchema);

export default taskModel;
