const authMiddleware = (req, res, next) => {

  // temporary user id for testing
  req.userId = "64f123456789123456789123";

  next();
};

module.exports = authMiddleware;