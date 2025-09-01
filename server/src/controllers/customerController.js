const db = require("../config/db");

const createCustomer = (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  db.run(
    `INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)`,
    [first_name, last_name, phone_number],
    function (err) {
      if (err) {
        if (err.message.includes("UNIQUE constraint failed")) {
          return res.status(400).json({ error: "Phone number already exists" });
        }
        return res.status(500).json({ error: "Server error" });
      }
      res
        .status(201)
        .json({ id: this.lastID, first_name, last_name, phone_number });
    }
  );
};

const getAllCustomers = (req, res) => {
  const {
    page = 1,
    limit = 10,
    search = "",
    sortBy = "first_name",
    sortOrder = "ASC",
    city = "",
  } = req.query;
  const offset = (page - 1) * limit;
  let query = `SELECT c.*, COUNT(a.id) as address_count 
               FROM customers c 
               LEFT JOIN addresses a ON c.id = a.customer_id`;
  let params = [];
  let whereClauses = [];

  if (search) {
    whereClauses.push(
      `(c.first_name LIKE ? OR c.last_name LIKE ? OR c.phone_number LIKE ?)`
    );
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (city) {
    whereClauses.push(
      `c.id IN (SELECT customer_id FROM addresses WHERE city LIKE ?)`
    );
    params.push(`%${city}%`);
  }
  if (whereClauses.length) {
    query += ` WHERE ${whereClauses.join(" AND ")}`;
  }
  query += ` GROUP BY c.id ORDER BY ${sortBy} ${sortOrder} LIMIT ? OFFSET ?`;
  params.push(parseInt(limit), parseInt(offset));

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ error: "Server error" });
    db.get(`SELECT COUNT(*) as total FROM customers`, (err, countResult) => {
      if (err) return res.status(500).json({ error: "Server error" });
      res.json({
        customers: rows,
        total: countResult.total,
        page: parseInt(page),
        limit: parseInt(limit),
      });
    });
  });
};

const getCustomerById = (req, res) => {
  const { id } = req.params;
  db.get(`SELECT * FROM customers WHERE id = ?`, [id], (err, row) => {
    if (err) return res.status(500).json({ error: "Server error" });
    if (!row) return res.status(404).json({ error: "Customer not found" });
    res.json(row);
  });
};

const updateCustomer = (req, res) => {
  const { id } = req.params;
  const { first_name, last_name, phone_number } = req.body;
  db.run(
    `UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?`,
    [first_name, last_name, phone_number, id],
    function (err) {
      if (err) {
        if (err.message.includes("UNIQUE constraint failed")) {
          return res.status(400).json({ error: "Phone number already exists" });
        }
        return res.status(500).json({ error: "Server error" });
      }
      if (this.changes === 0)
        return res.status(404).json({ error: "Customer not found" });
      res.json({ id, first_name, last_name, phone_number });
    }
  );
};

const deleteCustomer = (req, res) => {
  const { id } = req.params;
  db.run(`DELETE FROM customers WHERE id = ?`, [id], function (err) {
    if (err) return res.status(500).json({ error: "Server error" });
    if (this.changes === 0)
      return res.status(404).json({ error: "Customer not found" });
    res.status(204).send();
  });
};

module.exports = {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
