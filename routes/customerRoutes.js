const express = require("express");
const router = express.Router();

const {
    getCustomers,
    addCustomer,
    searchCustomers,
    updateCustomer,
    deleteCustomer
} = require("../controllers/customerController");

// Get All Customers
router.get("/", getCustomers);

// Add Customer
router.post("/", addCustomer);

// Search Customer
router.get("/search", searchCustomers);

// Update Customer
router.put("/:id", updateCustomer);

// Delete Customer
router.delete("/:id", deleteCustomer);

module.exports = router;