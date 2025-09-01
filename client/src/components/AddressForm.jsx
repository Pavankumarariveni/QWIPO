import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

const COLORS = {
  bgWhite: "bg-white",
  borderGray: "border-[#D0D4E4]",
  focusBlue: "focus:border-[#3F58A8] focus:ring-2 focus:ring-[#3F58A8]/50",
  btnBlue: "bg-[#3F58A8]",
  btnBlueHover: "hover:bg-[#2a3d82]",
  btnGray: "bg-gray-300",
  btnGrayHover: "hover:bg-gray-400",
  textRed: "text-red-600",
  textPrimary: "text-[#1A2340]",
};

function AddressForm({ customerId, address = {}, isEdit = false }) {
  const [formData, setFormData] = useState({
    address_details: address.address_details || "",
    city: address.city || "",
    state: address.state || "",
    pin_code: address.pin_code || "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.address_details)
      newErrors.address_details = "Address details are required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.pin_code) newErrors.pin_code = "Pin code is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      if (isEdit) {
        await axios.put(`${API_BASE_URL}/addresses/${address.id}`, formData);
      } else {
        await axios.post(
          `${API_BASE_URL}/customers/${customerId}/addresses`,
          formData
        );
      }
      navigate(`/customers/${customerId}`);
    } catch (err) {
      setServerError(err.response?.data?.error || "Failed to save address");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
    setServerError(null);
  };

  return (
    <div
      className={`${COLORS.bgWhite} p-8 rounded-xl shadow-lg max-w-lg mx-auto`}
    >
      <h2
        className={`text-3xl font-extrabold mb-6 tracking-tight ${COLORS.textPrimary}`}
      >
        {isEdit ? "Edit Address" : "Add Address"}
      </h2>
      {serverError && (
        <p className={`${COLORS.textRed} mb-6 font-semibold`}>{serverError}</p>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-semibold text-[#222A35]">
            Address Details
          </label>
          <input
            type="text"
            name="address_details"
            value={formData.address_details}
            onChange={handleChange}
            className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
            aria-invalid={errors.address_details ? "true" : "false"}
            aria-describedby="address_details_error"
          />
          {errors.address_details && (
            <p
              id="address_details_error"
              className={`${COLORS.textRed} mt-1 text-sm font-medium`}
            >
              {errors.address_details}
            </p>
          )}
        </div>
        <div>
          <label className="block mb-2 text-sm font-semibold text-[#222A35]">
            City
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
            aria-invalid={errors.city ? "true" : "false"}
            aria-describedby="city_error"
          />
          {errors.city && (
            <p
              id="city_error"
              className={`${COLORS.textRed} mt-1 text-sm font-medium`}
            >
              {errors.city}
            </p>
          )}
        </div>
        <div>
          <label className="block mb-2 text-sm font-semibold text-[#222A35]">
            State
          </label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
            aria-invalid={errors.state ? "true" : "false"}
            aria-describedby="state_error"
          />
          {errors.state && (
            <p
              id="state_error"
              className={`${COLORS.textRed} mt-1 text-sm font-medium`}
            >
              {errors.state}
            </p>
          )}
        </div>
        <div>
          <label className="block mb-2 text-sm font-semibold text-[#222A35]">
            Pin Code
          </label>
          <input
            type="text"
            name="pin_code"
            value={formData.pin_code}
            onChange={handleChange}
            className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
            aria-invalid={errors.pin_code ? "true" : "false"}
            aria-describedby="pin_code_error"
          />
          {errors.pin_code && (
            <p
              id="pin_code_error"
              className={`${COLORS.textRed} mt-1 text-sm font-medium`}
            >
              {errors.pin_code}
            </p>
          )}
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className={`flex-1 ${COLORS.btnBlue} text-white py-3 rounded-lg font-semibold transition disabled:opacity-50 ${COLORS.btnBlueHover}`}
          >
            {loading
              ? isEdit
                ? "Updating..."
                : "Saving..."
              : isEdit
              ? "Update"
              : "Create"}
          </button>
          <button
            type="button"
            onClick={() => navigate(`/customers/${customerId}`)}
            className={`flex-1 ${COLORS.btnGray} text-gray-800 py-3 rounded-lg font-semibold transition ${COLORS.btnGrayHover}`}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddressForm;
