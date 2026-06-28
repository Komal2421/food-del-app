import orderModel from "../models/orderModel.js";

const STATUSES = ["Food Processing", "Out for delivery", "Delivered"];

// POST /api/order/place  (customer) — body: { items, amount, address }
export const placeOrder = async (req, res) => {
  try {
    const { items, amount, address } = req.body;
    if (!items?.length || !amount || !address) {
      return res.json({ success: false, message: "Missing order details" });
    }
    const order = await orderModel.create({
      userId: req.user.id,
      items,
      amount,
      address,
    });
    res.json({ success: true, message: "Order placed", orderId: order._id });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error placing order" });
  }
};

// POST /api/order/userorders  (customer) — the logged-in user's orders
export const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching orders" });
  }
};

// GET /api/order/list  (admin) — all orders
export const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching orders" });
  }
};

// POST /api/order/status  (admin) — body: { orderId, status }
export const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    if (!STATUSES.includes(status)) {
      return res.json({ success: false, message: "Invalid status" });
    }
    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    if (!order) {
      return res.json({ success: false, message: "Order not found" });
    }
    res.json({ success: true, message: "Status updated", data: order });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error updating status" });
  }
};
