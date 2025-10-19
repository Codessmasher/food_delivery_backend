import Order from "../models/Order.js";

/**
 * @desc    Create a new order
 */
export const createOrder = async (req, res) => {
  try {
    const order = new Order({
      user: req.user._id,
      items: req.body.items,
      totalPrice: req.body.totalPrice,
      deliveryAddress: req.body.deliveryAddress,
      paymentMethod: req.body.paymentMethod,
      paymentStatus: req.body.paymentStatus || "pending",
    });

    await order.save();
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    res.status(400).json({ message: "Invalid order data", error: err.message });
  }
};

/**
 * @desc    Get all orders (Admin only)
 */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.menuItem", "name price");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc    Get logged-in user's orders
 */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate(
      "items.menuItem",
      "name price"
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc    Get single order by ID
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("items.menuItem", "name price");

    if (!order) return res.status(404).json({ message: "Order not found" });

    // Allow only admin or owner
    if (
      req.user.role !== "admin" &&
      order.user._id.toString() !== req.user._id.toString()
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to view this order" });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc    Assign delivery partner (Admin only)
 */
export const assignDeliveryPartner = async (req, res) => {
  try {
    const { deliveryPartner } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.deliveryPartner = deliveryPartner;
    order.status = "outForDelivery";
    await order.save();

    res.json({ message: "Delivery partner assigned", order });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
