const db = require("../config/db");

// Get All Products
const getProducts = (req, res) => {
    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

// Add Product
const addProduct = (req, res) => {
    const {
        product_code,
        product_name,
        category,
        buying_price,
        selling_price,
        stock
    } = req.body;

    const sql = `
        INSERT INTO products
        (product_code, product_name, category, buying_price, selling_price, stock)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            product_code,
            product_name,
            category,
            buying_price,
            selling_price,
            stock
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Product Added Successfully"
            });
        }
    );
};

module.exports = {
    getProducts,
    addProduct
};