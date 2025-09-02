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
  successGreen: "text-green-600",
};

function CustomerForm({ customer = {}, isEdit = false }) {
  const [formData, setFormData] = useState({
    first_name: customer.first_name || "",
    last_name: customer.last_name || "",
    phone_number: customer.phone_number || "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!formData.first_name) newErrors.first_name = "First name is required";
    if (!formData.last_name) newErrors.last_name = "Last name is required";
    if (!formData.phone_number)
      newErrors.phone_number = "Phone number is required";
    else if (!/^\+?[1-9]\d{1,14}$/.test(formData.phone_number)) {
      newErrors.phone_number = "Invalid phone number format";
    }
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
        await axios.put(`${API_BASE_URL}/customers/${customer.id}`, formData);
      } else {
        await axios.post(`${API_BASE_URL}/customers`, formData);
      }
      setShowSuccessModal(true);
    } catch (err) {
      setServerError(err.response?.data?.error || "Failed to save customer");
      setShowErrorModal(true);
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

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    navigate("/customers");
  };

  const handleErrorModalClose = () => {
    setShowErrorModal(false);
    setServerError(null);
  };

  return (
    <div>
      <div
        className={`${COLORS.bgWhite} p-8 rounded-xl shadow-lg max-w-lg mx-auto`}
      >
        <h2
          className={`text-3xl font-extrabold mb-6 tracking-tight ${COLORS.textPrimary}`}
        >
          {isEdit ? "Edit Customer" : "Add Customer"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm font-semibold text-[#222A35]">
              First Name
            </label>
            <input
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
              aria-invalid={errors.first_name ? "true" : "false"}
              aria-describedby="first_name_error"
            />
            {errors.first_name && (
              <p
                id="first_name_error"
                className={`${COLORS.textRed} mt-1 text-sm font-medium`}
              >
                {errors.first_name}
              </p>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-semibold text-[#222A35]">
              Last Name
            </label>
            <input
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
              aria-invalid={errors.last_name ? "true" : "false"}
              aria-describedby="last_name_error"
            />
            {errors.last_name && (
              <p
                id="last_name_error"
                className={`${COLORS.textRed} mt-1 text-sm font-medium`}
              >
                {errors.last_name}
              </p>
            )}
          </div>
          <div>
            <label className="block mb-2 text-sm font-semibold text-[#222A35]">
              Phone Number
            </label>
            <input
              type="text"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              className={`w-full border ${COLORS.borderGray} rounded-lg px-4 py-3 text-lg outline-none transition ${COLORS.focusBlue}`}
              aria-invalid={errors.phone_number ? "true" : "false"}
              aria-describedby="phone_number_error"
              placeholder="+1234567890"
            />
            {errors.phone_number && (
              <p
                id="phone_number_error"
                className={`${COLORS.textRed} mt-1 text-sm font-medium`}
              >
                {errors.phone_number}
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
              onClick={() => navigate("/customers")}
              className={`flex-1 ${COLORS.btnGray} text-gray-800 py-3 rounded-lg font-semibold transition ${COLORS.btnGrayHover}`}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.bgWhite} p-6 rounded-xl shadow-lg text-center max-w-sm w-full`}
          >
            <div className="flex justify-center mb-4">
              <svg
                className={`w-16 h-16 ${COLORS.successGreen}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className={`text-xl font-bold mb-4 ${COLORS.textPrimary}`}>
              {isEdit
                ? "Customer Updated Successfully"
                : "Customer Created Successfully"}
            </h3>
            <button
              onClick={handleSuccessModalClose}
              className={`${COLORS.btnBlue} text-white py-2 px-6 rounded-lg font-semibold transition ${COLORS.btnBlueHover}`}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showErrorModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.bgWhite} p-6 rounded-xl shadow-lg text-center max-w-sm w-full`}
          >
            <div className="flex justify-center mb-4">
              <svg
                className={`w-16 h-16 ${COLORS.textRed}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h3 className={`text-xl font-bold mb-4 ${COLORS.textPrimary}`}>
              Error
            </h3>
            <p className={`${COLORS.textRed} mb-4`}>{serverError}</p>
            <button
              onClick={handleErrorModalClose}
              className={`${COLORS.btnBlue} text-white py-2 px-6 rounded-lg font-semibold transition ${COLORS.btnBlueHover}`}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerForm;
