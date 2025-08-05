const Order = require('../models/Order')
exports.getShippedOrders = async (req, res) => {
  const orders = await Order.find({ order_status: 'shipped' });
  res.json(orders);
}
exports.updateTotalAmount = async (req, res) => {
    const { order_id } = req.params;
  const { amount } = req.body;
     await Order.updateOne({ order_id: Number(order_id) }, { $set: { total_amount: amount } });
  res.json({ message: 'Total amount updated' });
}
       exports.deleteOrder = async (req, res) => {
  const { order_id } = req.params;
    await Order.deleteOne({ order_id: Number(order_id) })
  res.json({ message: 'Order deleted' })
}
exports.getByCustomerName = async (req, res) => {
  const { name } = req.params;
  const order = await Order.findOne({ customer_name: name })
  res.json(order);
}
  exports.updateOrderStatus = async (req, res) => {
  const { order_id } = req.params
  const { status } = req.body;
  await Order.updateOne({ order_id: Number(order_id) }, { $set: { order_status: status } });
  res.json({ message: 'Order status updated' });
}
exports.getHighValueOrders = async (req, res) => {
  const orders = await Order.find({ total_amount: { $gte: 15000 } });
  res.json(orders);
};
