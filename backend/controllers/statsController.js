import foodModel from "../models/foodModel.js";
import orderModel from "../models/orderModel.js";

// GET /api/admin/stats  (admin) — dashboard summary
export const getStats = async (req, res) => {
  try {
    const [totalItems, orders] = await Promise.all([
      foodModel.countDocuments(),
      orderModel.find({}).lean(),
    ]);

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, o) => sum + (o.amount || 0), 0);

    // count orders per status
    const statusBreakdown = {};
    // tally units sold + revenue per product (grouped by name)
    const tally = {};

    for (const order of orders) {
      statusBreakdown[order.status] = (statusBreakdown[order.status] || 0) + 1;
      for (const item of order.items || []) {
        const key = item.name;
        if (!tally[key]) tally[key] = { name: item.name, quantity: 0, revenue: 0 };
        tally[key].quantity += item.quantity || 0;
        tally[key].revenue += (item.price || 0) * (item.quantity || 0);
      }
    }

    const bestSellers = Object.values(tally)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    const recentOrders = [...orders]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map((o) => ({
        _id: o._id,
        customer: `${o.address?.firstName || ""} ${o.address?.lastName || ""}`.trim(),
        amount: o.amount,
        status: o.status,
        itemCount: (o.items || []).length,
        createdAt: o.createdAt,
      }));

    res.json({
      success: true,
      data: {
        totalItems,
        totalOrders,
        totalRevenue,
        statusBreakdown,
        bestSellers,
        recentOrders,
      },
    });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error fetching stats" });
  }
};
