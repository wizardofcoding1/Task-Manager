import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import notFoundMiddleware from "./Middleware/notFound.middleware.js";
import errorHandlerMiddleware from "./Middleware/error.middleware.js";

dotenv.config();

const app = express();  

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", process.env.CLIENT_URL || "http://localhost:5173");
  res.header("Access-Control-Allow-Credentials", "true");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
  res.header("Access-Control-Allow-Methods", "GET, POST, PATCH, PUT, DELETE, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));


// The ROute
import authRouter from "./Routes/user.routes.js";
import taskRouter from "./Routes/task.routes.js";

app.use("/api/auth", authRouter);
app.use("/api/tasks", taskRouter);

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

export default app;







