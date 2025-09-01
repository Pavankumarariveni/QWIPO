const express = require("express");
const {
  validate,
  customerValidationRules,
  idValidationRules,
} = require("../middleware/validate");
const {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} = require("../controllers/customerController");

const router = express.Router();

// POST /api/customers
router.post("/", customerValidationRules(), validate, createCustomer);

// GET /api/customers
router.get("/", getAllCustomers);

// GET /api/customers/:id
router.get("/:id", idValidationRules(), validate, getCustomerById);

// PUT /api/customers/:id
router.put(
  "/:id",
  idValidationRules(),
  customerValidationRules(),
  validate,
  updateCustomer
);

// DELETE /api/customers/:id
router.delete("/:id", idValidationRules(), validate, deleteCustomer);

module.exports = router;
