import { Router } from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

// Controllers
import { register, login } from "../controllers/authController.js";
import {
  getAllUsers,
  getUserById,
  updateUserRole,
  deleteUser, 
  getMyProfile,
  updateMyProfile,
} from "../controllers/userController.js";
import {
  getMenuItems,
  getMenuItemById,
  createMenuItem, 
  updateMenuItem,
  deleteMenuItem,
} from "../controllers/menuController.js";
import {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  assignDeliveryPartner,
} from "../controllers/orderController.js";
import {
  getAssignedOrders,
  updateOrderStatus,
} from "../controllers/deliveryController.js";

const router = Router();

/**
 * @desc Health check
 * @route GET /
 */
router.get("/", (req, res) => {
  res.json({ message: "API is running..." });
});

/* --------------------- AUTH & USER ROUTES --------------------- */
router.post("/users/register", register);
router.post("/users/login", login);

router.get("/users/profile", protect, getMyProfile);
router.put("/users/profile", protect, updateMyProfile);

router.get("/users", protect, authorizeRoles("admin"), getAllUsers);
router.get("/users/:id", protect, authorizeRoles("admin"), getUserById);
router.patch("/users/:id/role", protect, authorizeRoles("admin"), updateUserRole);
router.delete("/users/:id", protect, authorizeRoles("admin"), deleteUser);

/* --------------------- MENU ROUTES --------------------- */
router.get("/menu", getMenuItems);
router.get("/menu/:id", getMenuItemById);
router.post("/menu", protect, authorizeRoles("admin"), createMenuItem);
router.put("/menu/:id", protect, authorizeRoles("admin"), updateMenuItem);
router.delete("/menu/:id", protect, authorizeRoles("admin"), deleteMenuItem);

/* --------------------- ORDER ROUTES --------------------- */
router.post("/orders", protect, authorizeRoles("user"), createOrder);
router.get("/orders", protect, authorizeRoles("admin"), getAllOrders);
router.get("/orders/my", protect, authorizeRoles("user"), getMyOrders);
router.get("/orders/:id", protect, getOrderById);
router.patch("/orders/:id/assign", protect, authorizeRoles("admin"), assignDeliveryPartner);

/* --------------------- DELIVERY ROUTES --------------------- */
router.get(
  "/delivery/orders",
  protect,
  authorizeRoles("deliveryPartner"),
  getAssignedOrders
);
router.patch(
  "/delivery/orders/:id/status",
  protect,
  authorizeRoles("deliveryPartner"),
  updateOrderStatus
);
// router.patch(
//   "/orders/:id/payment",
//   protect,
//   authorizeRoles("admin"),
//   updatePaymentStatus
// );
export default router;
