const express = require("express");

const {
  registerUser,
  loginUser,
  getCustomers,
  deleteCustomer,
} = require("../controllers/authController");

const router = express.Router();


// ===============================
// REGISTER USER
// ===============================

router.post(
  "/register",
  registerUser
);


// ===============================
// LOGIN USER
// ===============================

router.post(
  "/login",
  loginUser
);


// ===============================
// GET ALL CUSTOMERS
// ===============================

router.get(
  "/users",
  getCustomers
);


// ===============================
// DELETE CUSTOMER
// ===============================

router.delete(
  "/users/:id",
  deleteCustomer
);


module.exports = router;