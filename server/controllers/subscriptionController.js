const SubscriptionPlan = require('../models/SubscriptionPlan');
const asyncHandler = require('../middleware/asyncHandler');

exports.getPlans = asyncHandler(async (req, res) => {
  const plans = await SubscriptionPlan.find({ isActive: true }).sort({ sortOrder: 1 });
  res.json({ success: true, count: plans.length, data: plans });
});
