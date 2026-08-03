const db = require("../config/db");

// Get All Customers
const getCustomers = (req, res) => {
    const sql = "SELECT * FROM customers";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};

// Add Customer
const addCustomer = (req, res) => {
    const { customer_name, phone, address, due } = req.body;

    // Get Last Customer Code
    const codeSql = "SELECT MAX(customer_code) AS lastCode FROM customers";

    db.query(codeSql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        let customerCode = 1001;

        if (result[0].lastCode) {
            customerCode = result[0].lastCode + 1;
        }

        const sql = `
            INSERT INTO customers
            (customer_code, customer_name, phone, address, due, date)
            VALUES (?, ?, ?, ?, ?, CURDATE())
        `;

        db.query(
            sql,
            [
                customerCode,
                customer_name,
                phone,
                address,
                due || 0
            ],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: "Customer Added Successfully",
                    customer_code: customerCode
                });
            }
        );
    });
};
// Search Customer
const searchCustomers = (req, res) => {
    const { keyword } = req.query;

    const sql = `
        SELECT * FROM customers
        WHERE customer_name LIKE ? 
        OR phone LIKE ?
        OR customer_code LIKE ?
    `;

    db.query(
        sql,
        [`%${keyword}%`, `%${keyword}%`, `%${keyword}%`],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};
// Update Customer
const updateCustomer = (req, res) => {
    const { id } = req.params;
    const { customer_name, phone, address, due } = req.body;

    const sql = `
        UPDATE customers
        SET
            customer_name = ?,
            phone = ?,
            address = ?,
            due = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [customer_name, phone, address, due, id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Customer Not Found"
                });
            }

            res.json({
                message: "Customer Updated Successfully"
            });
        }
    );
};
// Delete Customer
const deleteCustomer = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM customers WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Customer Not Found"
            });
        }

        res.json({
            message: "Customer Deleted Successfully"
        });
    });
};
module.exports = {
    getCustomers,
    addCustomer,
    searchCustomers,
    updateCustomer,
    deleteCustomer
};