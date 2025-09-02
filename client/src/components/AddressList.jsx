import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

// Swiss-style color palette
const COLORS = {
  bg: "bg-[#F6F7F9]",
  white: "bg-white",
  accent: "text-[#3F58A8]",
  orangeAccent: "text-[#FF934F]",
  deepBlue: "bg-[#1A2340]",
  grayRow: "bg-[#E1E4EB]",
  lightRow: "bg-[#F6F7F9]",
  border: "border-[#E1E4EB]",
  danger: "text-red-600",
  accentOrangeBg: "bg-[#FF934F]",
  hoverOrangeBg: "hover:bg-[#d97a37]",
  successGreen: "text-green-600",
};

function AddressList({ customerId }) {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [addressToDelete, setAddressToDelete] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  useEffect(() => {
    fetchAddresses();
    // eslint-disable-next-line
  }, [customerId]);

  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/customers/${customerId}/addresses`
      );
      setAddresses(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch addresses");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (addressId) => {
    setAddressToDelete(addressId);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (addressToDelete) {
      try {
        await axios.delete(`${API_BASE_URL}/addresses/${addressToDelete}`);
        setShowSuccessModal(true);
        fetchAddresses();
      } catch (err) {
        setError("Failed to delete address");
        setShowErrorModal(true);
        console.error(err);
      }
    }
    setShowDeleteDialog(false);
    setAddressToDelete(null);
  };

  const handleDeleteCancel = () => {
    setShowDeleteDialog(false);
    setAddressToDelete(null);
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
  };

  const handleErrorModalClose = () => {
    setShowErrorModal(false);
    setError(null);
  };

  return (
    <div className={`${COLORS.white} p-6 rounded-xl shadow-lg mt-9 relative`}>
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 ">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1A2340]">
          Addresses
        </h2>
        <div>
          <Link
            to={`/customers/${customerId}/edit?addressId=new`}
            className={`inline-block px-6 py-3 rounded-lg font-semibold text-white transition ${COLORS.accentOrangeBg} ${COLORS.hoverOrangeBg} focus:outline-none focus:ring-4 focus:ring-[#FF934F]/50`}
          >
            Add Address
          </Link>
        </div>
      </div>
      {loading && <p className="text-lg text-gray-500">Loading...</p>}
      {error && !showErrorModal && (
        <p className="text-red-600 text-lg font-semibold mb-4">{error}</p>
      )}

      <div
        className="overflow-auto"
        tabIndex={0}
        role="region"
        aria-labelledby="addressTableCaption"
      >
        <table className="min-w-full border-collapse rounded-lg shadow-sm">
          <caption id="addressTableCaption" className="sr-only">
            Addresses Table
          </caption>
          <thead>
            <tr className="bg-[#3F58A8] text-white">
              <th className="p-3 font-semibold">ID</th>
              <th className="p-3 font-semibold">Details</th>
              <th className="p-3 font-semibold">City</th>
              <th className="p-3 font-semibold">State</th>
              <th className="p-3 font-semibold">Pin Code</th>
              <th className="p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {addresses.map((address, idx) => (
              <tr
                key={address.id}
                className={
                  idx % 2 === 0
                    ? `${COLORS.lightRow} text-center`
                    : `${COLORS.grayRow} text-center`
                }
              >
                <td className="p-3 text-base text-[#222A35]">{address.id}</td>
                <td className="p-3 text-base text-[#222A35]">
                  {address.address_details}
                </td>
                <td className="p-3 text-base text-[#222A35]">{address.city}</td>
                <td className="p-3 text-base text-[#222A35]">
                  {address.state}
                </td>
                <td className="p-3 text-base text-[#222A35]">
                  {address.pin_code}
                </td>
                <td className="p-3 text-base flex flex-col sm:flex-row gap-1">
                  <Link
                    to={`/customers/${customerId}/edit?addressId=${address.id}`}
                    className="text-[#3F58A8] hover:underline hover:text-[#FF934F] font-semibold mr-2 transition"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteClick(address.id)}
                    className="text-red-600 hover:underline font-semibold transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.white} p-6 rounded-lg shadow-xl max-w-md w-full`}
          >
            <h3 className="text-xl font-bold text-[#1A2340] mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this address?
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={handleDeleteCancel}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.white} p-6 rounded-xl shadow-lg text-center max-w-sm w-full`}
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
            <h3 className={`text-xl font-bold mb-4 text-[#1A2340]`}>
              Address Deleted Successfully
            </h3>
            <button
              onClick={handleSuccessModalClose}
              className={`px-6 py-2 bg-[#3F58A8] text-white rounded-lg font-semibold transition hover:bg-[#2a3d82]`}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showErrorModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.white} p-6 rounded-xl shadow-lg text-center max-w-sm w-full`}
          >
            <div className="flex justify-center mb-4">
              <svg
                className={`w-16 h-16 ${COLORS.danger}`}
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
            <h3 className={`text-xl font-bold mb-4 text-[#1A2340]`}>Error</h3>
            <p className={`${COLORS.danger} mb-4`}>{error}</p>
            <button
              onClick={handleErrorModalClose}
              className={`px-6 py-2 bg-[#3F58A8] text-white rounded-lg font-semibold transition hover:bg-[#2a3d82]`}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddressList;
