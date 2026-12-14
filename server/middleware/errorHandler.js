const notFound = (req, res, next) => {
  const error = new Error(`Not found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorHandler = (err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource ID" });
  }

  const statusCode = err.statusCode || 500;
  return res.status(statusCode).json({
    message: statusCode === 500 ? "Server error" : err.message,
  });
};

module.exports = { notFound, errorHandler };
