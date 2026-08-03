const express = require("express");
const app = express();

const db = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const customerRoutes = require("./routes/customerRoutes");
const supplierRoutes = require("./routes/supplierRoutes");

app.use(express.json());
app.use("/products", productRoutes);
app.use("/categories", categoryRoutes);
app.use("/customers", customerRoutes);
app.use("/suppliers", supplierRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Super Shop POS");
});

// Update Product
app.put("/products/:id", (req, res) => {
    const { id } = req.params;

    const {
        product_code,
        product_name,
        category,
        buying_price,
        selling_price,
        stock
    } = req.body;

    const sql = `
        UPDATE products
        SET
            product_code = ?,
            product_name = ?,
            category = ?,
            buying_price = ?,
            selling_price = ?,
            stock = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            product_code,
            product_name,
            category,
            buying_price,
            selling_price,
            stock,
            id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Product Updated Successfully"
            });
        }
    );
});
// Delete Product
app.delete("/products/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM products WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product Not Found"
            });
        }

        res.json({
            message: "Product Deleted Successfully"
        });
    });
});
// Search Product
app.get("/products/search", (req, res) => {
    const { keyword } = req.query;

    const sql = `
        SELECT * FROM products
        WHERE product_name LIKE ? OR product_code LIKE ?
    `;

    db.query(sql, [`%${keyword}%`, `%${keyword}%`], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});
// Get All Categories
app.get("/categories", (req, res) => {
    const sql = "SELECT * FROM categories";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
});
// Add Category
app.post("/categories", (req, res) => {
    const { category_name } = req.body;

    const sql = `
        INSERT INTO categories (category_name)
        VALUES (?)
    `;

    db.query(sql, [category_name], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Category Added Successfully"
        });
    });
});
// Update Category
app.put("/categories/:id", (req, res) => {
    const { id } = req.params;
    const { category_name } = req.body;

    const sql = `
        UPDATE categories
        SET category_name = ?
        WHERE id = ?
    `;

    db.query(sql, [category_name, id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        res.json({
            message: "Category Updated Successfully"
        });
    });
});
// Delete Category
app.delete("/categories/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM categories WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Category Not Found"
            });
        }

        res.json({
            message: "Category Deleted Successfully"
        });
    });
});
// Server Start
app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});