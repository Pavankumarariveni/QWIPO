// const db = require("../config/db");

// const createAddress = (req, res) => {
//   const { id } = req.params;
//   const { address_details, city, state, pin_code } = req.body;
//   db.get(`SELECT id FROM customers WHERE id = ?`, [id], (err, row) => {
//     if (err) return res.status(500).json({ error: "Server error" });
//     if (!row) return res.status(404).json({ error: "Customer not found" });
//     db.run(
//       `INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)`,
//       [id, address_details, city, state, pin_code],
//       function (err) {
//         if (err) return res.status(500).json({ error: "Server error" });
//         res
//           .status(201)
//           .json({
//             id: this.lastID,
//             customer_id: parseInt(id),
//             address_details,
//             city,
//             state,
//             pin_code,
//           });
//       }
//     );
//   });
// };

// const getAddressesByCustomerId = (req, res) => {
//   const { id } = req.params;
//   db.get(`SELECT id FROM customers WHERE id = ?`, [id], (err, row) => {
//     if (err) return res.status(500).json({ error: "Server error" });
//     if (!row) return res.status(404).json({ error: "Customer not found" });
//     db.all(
//       `SELECT * FROM addresses WHERE customer_id = ?`,
//       [id],
//       (err, rows) => {
//         if (err) return res.status(500).json({ error: "Server error" });
//         res.json(rows);
//       }
//     );
//   });
// };

// const updateAddress = (req, res) => {
//   const { addressId } = req.params;
//   const { address_details, city, state, pin_code } = req.body;
//   db.get(
//     `SELECT customer_id FROM addresses WHERE id = ?`,
//     [addressId],
//     (err, row) => {
//       if (err) return res.status(500).json({ error: "Server error" });
//       if (!row) return res.status(404).json({ error: "Address not found" });
//       db.run(
//         `UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ? WHERE id = ?`,
//         [address_details, city, state, pin_code, addressId],
//         function (err) {
//           if (err) return res.status(500).json({ error: "Server error" });
//           if (this.changes === 0)
//             return res.status(404).json({ error: "Address not found" });
//           res.json({
//             id: parseInt(addressId),
//             customer_id: row.customer_id,
//             address_details,
//             city,
//             state,
//             pin_code,
//           });
//         }
//       );
//     }
//   );
// };

// const deleteAddress = (req, res) => {
//   const { addressId } = req.params;
//   db.run(`DELETE FROM addresses WHERE id = ?`, [addressId], function (err) {
//     if (err) return res.status(500).json({ error: "Server error" });
//     if (this.changes === 0)
//       return res.status(404).json({ error: "Address not found" });
//     res.status(204).send();
//   });
// };

// module.exports = {
//   createAddress,
//   getAddressesByCustomerId,
//   updateAddress,
//   deleteAddress,
// };

const db = require("../config/db");

const createAddress = (req, res) => {
  const { id } = req.params;
  const { address_details, city, state, pin_code } = req.body;
  db.get(`SELECT id FROM customers WHERE id = ?`, [id], (err, row) => {
    if (err) return res.status(500).json({ error: "Server error" });
    if (!row) return res.status(404).json({ error: "Customer not found" });
    db.run(
      `INSERT INTO addresses (customer_id, address_details, city, state, pin_code) VALUES (?, ?, ?, ?, ?)`,
      [id, address_details, city, state, pin_code],
      function (err) {
        if (err) return res.status(500).json({ error: "Server error" });
        res.status(201).json({
          id: this.lastID,
          customer_id: parseInt(id),
          address_details,
          city,
          state,
          pin_code,
        });
      }
    );
  });
};

const getAddressesByCustomerId = (req, res) => {
  const { id } = req.params;
  db.get(`SELECT id FROM customers WHERE id = ?`, [id], (err, row) => {
    if (err) return res.status(500).json({ error: "Server error" });
    if (!row) return res.status(404).json({ error: "Customer not found" });
    db.all(
      `SELECT * FROM addresses WHERE customer_id = ?`,
      [id],
      (err, rows) => {
        if (err) return res.status(500).json({ error: "Server error" });
        res.json(rows);
      }
    );
  });
};

const getAddressById = (req, res) => {
  const { addressId } = req.params;
  db.get(`SELECT * FROM addresses WHERE id = ?`, [addressId], (err, row) => {
    if (err) return res.status(500).json({ error: "Server error" });
    if (!row) return res.status(404).json({ error: "Address not found" });
    res.json(row);
  });
};

const updateAddress = (req, res) => {
  const { addressId } = req.params;
  const { address_details, city, state, pin_code } = req.body;
  db.get(
    `SELECT customer_id FROM addresses WHERE id = ?`,
    [addressId],
    (err, row) => {
      if (err) return res.status(500).json({ error: "Server error" });
      if (!row) return res.status(404).json({ error: "Address not found" });
      db.run(
        `UPDATE addresses SET address_details = ?, city = ?, state = ?, pin_code = ? WHERE id = ?`,
        [address_details, city, state, pin_code, addressId],
        function (err) {
          if (err) return res.status(500).json({ error: "Server error" });
          if (this.changes === 0)
            return res.status(404).json({ error: "Address not found" });
          res.json({
            id: parseInt(addressId),
            customer_id: row.customer_id,
            address_details,
            city,
            state,
            pin_code,
          });
        }
      );
    }
  );
};

const deleteAddress = (req, res) => {
  const { addressId } = req.params;
  db.run(`DELETE FROM addresses WHERE id = ?`, [addressId], function (err) {
    if (err) return res.status(500).json({ error: "Server error" });
    if (this.changes === 0)
      return res.status(404).json({ error: "Address not found" });
    res.status(204).send();
  });
};

module.exports = {
  createAddress,
  getAddressesByCustomerId,
  getAddressById,
  updateAddress,
  deleteAddress,
};
