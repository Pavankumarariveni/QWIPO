const express = require("express");
const {
  validate,
  addressValidationRules,
  idValidationRules,
  addressIdValidationRules,
} = require("../middleware/validate");
const {
  createAddress,
  getAddressesByCustomerId,
  updateAddress,
  deleteAddress,
  getAddressById,
} = require("../controllers/addressController");

const router = express.Router();

// POST /api/customers/:id/addresses
router.post(
  "/customers/:id/addresses",
  idValidationRules(),
  addressValidationRules(),
  validate,
  createAddress
);

// GET /api/customers/:id/addresses
router.get(
  "/customers/:id/addresses",
  idValidationRules(),
  validate,
  getAddressesByCustomerId
);

router.get(
  "/customers/:id/addresses/:addressId",
  idValidationRules(),
  validate,
  getAddressById
);

// PUT /api/addresses/:addressId
router.put(
  "/addresses/:addressId",
  addressIdValidationRules(),
  addressValidationRules(),
  validate,
  updateAddress
);

// DELETE /api/addresses/:addressId
router.delete(
  "/addresses/:addressId",
  addressIdValidationRules(),
  validate,
  deleteAddress
);

module.exports = router;
