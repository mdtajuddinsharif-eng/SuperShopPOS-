const db = require("../config/db");

// Get All Suppliers
const getSuppliers = (req, res) => {
    const sql = "SELECT * FROM suppliers";

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);
    });
};
// Add Supplier
const addSupplier = (req, res) => {
    const {
        supplier_name,
        phone,
        address,
        company_name,
        group_name,
        due
    } = req.body;

    // Get Last Supplier Code
    const codeSql = "SELECT MAX(supplier_code) AS lastCode FROM suppliers";

    db.query(codeSql, (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        let supplierCode = 100001;

        if (result[0].lastCode) {
            supplierCode = result[0].lastCode + 1;
        }

        const sql = `
            INSERT INTO suppliers
            (supplier_code, supplier_name, phone, address, company_name, group_name, due, date)
            VALUES (?, ?, ?, ?, ?, ?, ?, CURDATE())
        `;

        db.query(
            sql,
            [
                supplierCode,
                supplier_name,
                phone,
                address,
                company_name,
                group_name,
                due || 0
            ],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: "Supplier Added Successfully",
                    supplier_code: supplierCode
                });
            }
        );
    });
};
// Search Supplier
const searchSuppliers = (req, res) => {
    const { keyword } = req.query;

    const sql = `
        SELECT * FROM suppliers
        WHERE supplier_name LIKE ?
        OR phone LIKE ?
        OR supplier_code LIKE ?
        OR company_name LIKE ?
        OR group_name LIKE ?
    `;

    db.query(
        sql,
        [
            `%${keyword}%`,
            `%${keyword}%`,
            `%${keyword}%`,
            `%${keyword}%`,
            `%${keyword}%`
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );
};
// Update Supplier
const updateSupplier = (req, res) => {
    const { id } = req.params;

    const {
        supplier_name,
        phone,
        address,
        company_name,
        group_name,
        due
    } = req.body;

    const sql = `
        UPDATE suppliers
        SET
            supplier_name = ?,
            phone = ?,
            address = ?,
            company_name = ?,
            group_name = ?,
            due = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            supplier_name,
            phone,
            address,
            company_name,
            group_name,
            due,
            id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Supplier Not Found"
                });
            }

            res.json({
                message: "Supplier Updated Successfully"
            });
        }
    );
};
// Delete Supplier
const deleteSupplier = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM suppliers WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Supplier Not Found"
            });
        }

        res.json({
            message: "Supplier Deleted Successfully"
        });
    });
};
module.exports = {
    getSuppliers,
    addSupplier,
    searchSuppliers,
    updateSupplier,
    deleteSupplier
};