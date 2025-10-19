import Order from "../models/Order.js";

/**
 * @desc Get all orders assigned to logged-in delivery partner
 */
export const getAssignedOrders = async (req, res) => {
  try {
    const orders = await Order.find({ deliveryPartner: req.user._id })
      .populate("user", "name email phone")
      .populate("items.menuItem", "name price");

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc Update order status (outForDelivery → delivered)
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["outForDelivery", "delivered"];

    if (!validStatuses.includes(status)) {
      return res
        .status(400)
        .json({ message: "Invalid status update for delivery partner" });
    }

    const order = await Order.findOne({
      _id: req.params.id,
      deliveryPartner: req.user._id, // ensure only their own orders
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json({ message: "Order status updated", order });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc Update payment status of an order
 * @route PATCH /api/orders/:id/payment
 * @access Admin
 */
// export const updatePaymentStatus = async (req, res) => {
//   try {
//     const { paymentStatus } = req.body;
//     const validStatuses = ["pending", "paid", "failed", "refunded"];

//     if (!validStatuses.includes(paymentStatus)) {
//       return res.status(400).json({
//         message: "Invalid payment status. Allowed: pending, paid, failed, refunded",
//       });
//     }

//     const order = await Order.findById(req.params.id);

//     if (!order) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     order.paymentStatus = paymentStatus;
//     if (paymentStatus === "paid") {
//       order.paidAt = new Date();
//     }

//     await order.save();

//     res.json({ message: "Payment status updated", order });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// }; 