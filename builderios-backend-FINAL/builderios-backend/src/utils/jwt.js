const jwt = require('jsonwebtoken');
const config = require('../config');

const signAccessToken = (payload) =>
  jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.accessExpires,
  });

const signRefreshToken = (payload) =>
  jwt.sign(payload, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpires,
  });

const verifyAccessToken = (token) =>
  jwt.verify(token, config.jwt.secret);

const verifyRefreshToken = (token) =>
  jwt.verify(token, config.jwt.refreshSecret);

const issueTokenPair = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
    plan: user.plan,
  };
  return {
    accessToken: signAccessToken(payload),
    refreshToken: signRefreshToken({ id: user._id }),
  };
};

module.exports = {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  issueTokenPair,
};
