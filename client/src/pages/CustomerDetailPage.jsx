// import { useState, useEffect } from "react";
// import { useParams, Link, useSearchParams } from "react-router-dom";
// import axios from "axios";
// import AddressList from "../components/AddressList";
// import AddressForm from "../components/AddressForm";

// const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

// const COLORS = {
//   bgWhite: "bg-white",
//   deepBlueText: "text-[#1A2340]",
//   accentBlueBg: "bg-[#3F58A8]",
//   accentOrangeBg: "bg-[#FF934F]",
//   accentBlueText: "text-[#3F58A8]",
//   textGray: "text-gray-700",
//   borderGray: "border-[#E1E4EB]",
//   hoverBlueBg: "hover:bg-[#2c3b7a]",
//   hoverOrangeBg: "hover:bg-[#d97a37]",
// };

// function CustomerDetailPage() {
//   const { id } = useParams();
//   const [searchParams] = useSearchParams();
//   const addressId = searchParams.get("addressId");
//   const [customer, setCustomer] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     fetchCustomer();
//   }, [id]);

//   const fetchCustomer = async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get(`${API_BASE_URL}/customers/${id}`);
//       setCustomer(response.data);
//       setError(null);
//     } catch (err) {
//       setError("Failed to fetch customer");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading)
//     return <p className={`${COLORS.deepBlueText} text-lg`}>Loading...</p>;
//   if (error)
//     return <p className="text-red-600 text-lg font-semibold">{error}</p>;
//   if (!customer) return null;

//   return (
//     <div className="max-w-6xl mx-auto px-2 md:px-6 py-8">
//       <div className={`${COLORS.bgWhite} p-8 rounded-lg shadow-lg mb-8`}>
//         <h2 className="text-3xl font-extrabold mb-6 tracking-tight text-[#1A2340]">
//           Customer Details
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-lg text-gray-800">
//           <div>
//             <p>
//               <strong className="font-semibold">ID:</strong>{" "}
//               <span className={COLORS.deepBlueText}>{customer.id}</span>
//             </p>
//             <p>
//               <strong className="font-semibold">First Name:</strong>{" "}
//               {customer.first_name}
//             </p>
//             <p>
//               <strong className="font-semibold">Last Name:</strong>{" "}
//               {customer.last_name}
//             </p>
//           </div>
//           <div>
//             <p>
//               <strong className="font-semibold">Phone:</strong>{" "}
//               {customer.phone_number}
//             </p>
//           </div>
//         </div>
//         <Link
//           to={`/customers/${id}/edit`}
//           className={`inline-block mt-6 px-6 py-3 rounded-lg font-semibold text-white transition ${COLORS.accentBlueBg} ${COLORS.hoverBlueBg} focus:outline-none focus:ring-4 focus:ring-[#3F58A8]/40`}
//         >
//           Edit Customer
//         </Link>
//       </div>

//       {addressId ? (
//         <AddressForm customerId={id} addressId={addressId} isEdit={true} />
//       ) : (
//         <>
//           <AddressList customerId={id} />
//         </>
//       )}
//     </div>
//   );
// }

// export default CustomerDetailPage;

import { useState, useEffect } from "react";
import {
  useParams,
  Link,
  useSearchParams,
  useNavigate,
} from "react-router-dom";
import axios from "axios";
import AddressList from "../components/AddressList";
import AddressForm from "../components/AddressForm";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

const COLORS = {
  bgWhite: "bg-white",
  deepBlueText: "text-[#1A2340]",
  accentBlueBg: "bg-[#3F58A8]",
  accentOrangeBg: "bg-[#FF934F]",
  accentBlueText: "text-[#3F58A8]",
  textGray: "text-gray-700",
  borderGray: "border-[#E1E4EB]",
  hoverBlueBg: "hover:bg-[#2c3b7a]",
  hoverOrangeBg: "hover:bg-[#d97a37]",
  accentRedBg: "bg-red-500",
  hoverRedBg: "hover:bg-red-700",
};

function CustomerDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const addressId = searchParams.get("addressId");
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCustomer();
  }, [id]);

  const fetchCustomer = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/customers/${id}`);
      setCustomer(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch customer");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${API_BASE_URL}/customers/${id}`);
      navigate("/customers");
    } catch (err) {
      setError("Failed to delete customer");
      console.error(err);
      setShowDeleteModal(false);
    }
  };

  if (loading)
    return <p className={`${COLORS.deepBlueText} text-lg`}>Loading...</p>;
  if (error)
    return <p className="text-red-600 text-lg font-semibold">{error}</p>;
  if (!customer) return null;

  return (
    <div className="max-w-6xl mx-auto px-2 md:px-6 py-8">
      <div className={`${COLORS.bgWhite} p-8 rounded-lg shadow-lg mb-8`}>
        <h2 className="text-3xl font-extrabold mb-6 tracking-tight text-[#1A2340]">
          Customer Details
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-lg text-gray-800">
          <div>
            <p>
              <strong className="font-semibold">ID:</strong>{" "}
              <span className={COLORS.deepBlueText}>{customer.id}</span>
            </p>
            <p>
              <strong className="font-semibold">First Name:</strong>{" "}
              {customer.first_name}
            </p>
            <p>
              <strong className="font-semibold">Last Name:</strong>{" "}
              {customer.last_name}
            </p>
          </div>
          <div>
            <p>
              <strong className="font-semibold">Phone:</strong>{" "}
              {customer.phone_number}
            </p>
          </div>
        </div>
        <div className="mt-6 space-x-0 space-y-2 md:space-y-0 md:space-x-4">
          <Link
            to={`/customers/${id}/edit`}
            className={`inline-block px-6 py-3 rounded-lg font-semibold text-white transition ${COLORS.accentBlueBg} ${COLORS.hoverBlueBg} focus:outline-none focus:ring-4 focus:ring-[#3F58A8]/40`}
          >
            Edit Customer
          </Link>
          <button
            onClick={() => setShowDeleteModal(true)}
            className={`inline-block px-6 py-3 rounded-lg font-semibold text-white transition ${COLORS.accentRedBg} ${COLORS.hoverRedBg} focus:outline-none focus:ring-4 focus:ring-[#FF934F]/40`}
          >
            Delete Customer
          </button>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className={`${COLORS.bgWhite} p-6 rounded-lg shadow-xl max-w-md w-full`}
          >
            <h3 className="text-xl font-bold mb-4 text-[#1A2340]">
              Confirm Delete Customer
            </h3>
            <p className="mb-4 text-gray-700">
              Are you sure you want to delete this customer? This action cannot
              be undone.
            </p>
            <div className="mb-6 text-gray-800">
              <p>
                <strong className="font-semibold">ID:</strong>{" "}
                <span className={COLORS.deepBlueText}>{customer.id}</span>
              </p>
              <p>
                <strong className="font-semibold">Name:</strong>{" "}
                {customer.first_name} {customer.last_name}
              </p>
              <p>
                <strong className="font-semibold">Phone:</strong>{" "}
                {customer.phone_number}
              </p>
            </div>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className={`px-4 py-2 rounded-lg font-semibold text-gray-700 border ${COLORS.borderGray} hover:bg-gray-100 focus:outline-none focus:ring-4 focus:ring-gray-300`}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className={`px-4 py-2 rounded-lg font-semibold text-white ${COLORS.accentRedBg} ${COLORS.hoverRedBg} focus:outline-none focus:ring-4 focus:ring-[#FF934F]/40`}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {addressId ? (
        <AddressForm customerId={id} addressId={addressId} isEdit={true} />
      ) : (
        <>
          <AddressList customerId={id} />
        </>
      )}
    </div>
  );
}

export default CustomerDetailPage;
