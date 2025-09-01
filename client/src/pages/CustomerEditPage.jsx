import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import axios from "axios";
import CustomerForm from "../components/CustomerForm";
import AddressForm from "../components/AddressForm";

const API_BASE_URL = `${import.meta.env.VITE_API_URL}`;

function CustomerEditPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const addressId = searchParams.get("addressId");
  const [customer, setCustomer] = useState(null);
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCustomer();
    if (addressId && addressId !== "new") {
      fetchAddress();
    }
  }, [id, addressId]);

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

  const fetchAddress = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/customers/${id}/addresses/${addressId}`
      );
      setAddress(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to fetch address");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  if (addressId === "new") {
    return <AddressForm customerId={id} />;
  }
  if (addressId) {
    return address ? (
      <AddressForm customerId={id} address={address} isEdit={true} />
    ) : null;
  }
  return customer ? <CustomerForm customer={customer} isEdit={true} /> : null;
}

export default CustomerEditPage;
