const { body, param, query, validationResult } = require("express-validator");

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const customerValidationRules = () => [
  body("first_name").notEmpty().withMessage("First name is required"),
  body("last_name").notEmpty().withMessage("Last name is required"),
  body("phone_number")
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(/^\+?[1-9]\d{1,14}$/)
    .withMessage("Invalid phone number format"),
];

const addressValidationRules = () => [
  body("address_details")
    .notEmpty()
    .withMessage("Address details are required"),
  body("city").notEmpty().withMessage("City is required"),
  body("state").notEmpty().withMessage("State is required"),
  body("pin_code").notEmpty().withMessage("Pin code is required"),
];

const idValidationRules = () => [
  param("id").isInt().withMessage("Customer ID must be an integer"),
];

const addressIdValidationRules = () => [
  param("addressId").isInt().withMessage("Address ID must be an integer"),
];

module.exports = {
  validate,
  customerValidationRules,
  addressValidationRules,
  idValidationRules,
  addressIdValidationRules,
};
