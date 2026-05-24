const { computeAnalytics } = require('../services/analytics.service');

const getSummary = async (req, res, next) => {
  try {
    const data = await computeAnalytics(req.user._id);
    res.json({ status: 'success', data });
  } catch (err) { next(err); }
};

module.exports = { getSummary };
