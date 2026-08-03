const express = require("express");
const router = express.Router();

const {
    getSuppliers,
    addSupplier,
    searchSuppliers,
    updateSupplier,
    deleteSupplier
} = require("../controllers/supplierController");

// Get All Suppliers
router.get("/", getSuppliers);

// Add Supplier
router.post("/", addSupplier);

// Search Suppliers
router.get("/search", searchSuppliers);

// Update Supplier
router.put("/:id", updateSupplier);

// Delete Supplier
router.delete("/:id", deleteSupplier);

module.exports = router;