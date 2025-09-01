import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

// Swiss-style color palette
const PALETTE = {
  deepBlue: "bg-[#1A2340]",
  accentBlue: "bg-[#3F58A8]",
  gray: "bg-[#F6F7F9]",
  lightGray: "bg-[#E1E4EB]",
  orange: "bg-[#FF934F]",
  white: "bg-white",
  textPrimary: "text-[#222A35]",
  textAccent: "text-[#3F58A8]",
};

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, [page, search, city]);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE_URL}/customers`, {
        params: { page, limit, search, city },
      });
      setCustomers(response.data.customers);
      setTotal(response.data.total);
      setError(null);
    } catch (err) {
      setError("Failed to fetch customers");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleCityFilter = (e) => {
    setCity(e.target.value);
    setPage(1);
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className={`${PALETTE.gray} flex justify-center`}>
      <div
        className={`${PALETTE.white} p-6 rounded-xl shadow-2xl w-full max-w-6xl`}
      >
        <h2
          className={`text-3xl font-extrabold tracking-tight mb-8 ${PALETTE.textPrimary}`}
        >
          Customers
        </h2>
        <div className="mb-6 flex flex-col md:flex-row gap-4 justify-between">
          <input
            type="text"
            placeholder="Search by name or phone"
            value={search}
            onChange={handleSearch}
            className={`border border-[#D0D4E4] p-3 rounded-lg w-full md:w-1/3 text-lg outline-none focus:border-[#3F58A8] transition duration-150`}
          />
          <input
            type="text"
            placeholder="Filter by city"
            value={city}
            onChange={handleCityFilter}
            className={`border border-[#D0D4E4] p-3 rounded-lg w-full md:w-1/3 text-lg outline-none focus:border-[#FF934F] transition duration-150`}
          />
          <Link
            to="/customers/new"
            className="inline-block px-6 py-3 rounded-lg font-semibold bg-[#FF934F] text-white shadow hover:bg-[#d97a37] transition text-lg"
          >
            Add Customer
          </Link>
        </div>

        {loading && <p className="text-lg text-gray-500">Loading...</p>}
        {error && (
          <p className="text-red-600 text-lg font-semibold mb-4">{error}</p>
        )}

        <div className="overflow-auto">
          <table className="w-full border-collapse rounded-lg shadow-sm">
            <thead>
              <tr className="bg-[#3F58A8] text-white">
                <th className="border-none p-3 font-semibold">ID</th>
                <th className="border-none p-3 font-semibold">First Name</th>
                <th className="border-none p-3 font-semibold">Last Name</th>
                <th className="border-none p-3 font-semibold">Phone</th>
                <th className="border-none p-3 font-semibold">Addresses</th>
                <th className="border-none p-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, idx) => (
                <tr
                  key={customer.id}
                  className={
                    idx % 2 === 0
                      ? "bg-[#F6F7F9] text-center"
                      : "bg-[#E1E4EB] text-center"
                  }
                >
                  <td className="p-3 text-base  text-[#222A35]">
                    {customer.id}
                  </td>
                  <td className="p-3 text-base text-[#222A35]">
                    {customer.first_name}
                  </td>
                  <td className="p-3 text-base text-[#222A35]">
                    {customer.last_name}
                  </td>
                  <td className="p-3 text-base text-[#222A35]">
                    {customer.phone_number}
                  </td>
                  <td className="p-3 text-base text-[#222A35]">
                    {customer.address_count}
                  </td>
                  <td className="p-3 text-base">
                    <Link
                      to={`/customers/${customer.id}`}
                      className="text-[#3F58A8] hover:underline hover:text-[#FF934F] font-semibold mr-4 transition"
                    >
                      View
                    </Link>
                    <Link
                      to={`/customers/${customer.id}/edit`}
                      className="text-[#3F58A8] hover:underline hover:text-[#FF934F] font-semibold transition"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="bg-[#E1E4EB] text-[#3F58A8] px-5 py-2 rounded-lg font-medium shadow hover:bg-[#3F58A8] hover:text-white transition disabled:opacity-50"
          >
            Previous
          </button>
          <span className={`text-lg font-semibold ${PALETTE.textPrimary}`}>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
            className="bg-[#E1E4EB] text-[#3F58A8] px-5 py-2 rounded-lg font-medium shadow hover:bg-[#3F58A8] hover:text-white transition disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerList;
