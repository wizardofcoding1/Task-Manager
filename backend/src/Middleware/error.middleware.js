export default function errorHandlerMiddleware(err, req, res, next) {
      const statusCode = err.status || 500;

      return res.status(statusCode).json({
            message: err.message || "Internal server error",
            error: process.env.NODE_ENV === "production" ? undefined : err.stack,
      });
}
