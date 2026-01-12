const Product = require("../models/Product");
const Order = require("../models/Order");

exports.dashboard = async (req, res) => {
  const products = await Product.countDocuments();
  const orders = await Order.countDocuments();

  const revenue = await Order.aggregate([
    { $match: { paymentStatus: "Completed" } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  res.json({
    products,
    orders,
    revenue: revenue[0]?.total || 0
  });
};
