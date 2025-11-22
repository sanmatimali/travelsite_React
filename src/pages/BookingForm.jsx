import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import packages from "../data/packages";

const BookingForm = () => {
  const { id } = useParams();
  const selectedPackage = packages.find((p) => p.id === Number(id));

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: selectedPackage?.title || "",
    travelers: 1,
    date: "",
  });

  const [totalPrice, setTotalPrice] = useState(selectedPackage?.price || 0);
  const [success, setSuccess] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("gpay"); // default GPay

  // Update total price whenever travelers change
  useEffect(() => {
    if (selectedPackage) {
      setTotalPrice(formData.travelers * selectedPackage.price);
    }
  }, [formData.travelers, selectedPackage]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "bookings"), {
      ...formData,
      packageId: id,
      totalPrice,
      paymentMethod,
      createdAt: serverTimestamp(),
    });

    setSuccess("✓ Booking submitted successfully!");

    setFormData({
      name: "",
      email: "",
      phone: "",
      destination: selectedPackage?.title || "",
      travelers: 1,
      date: "",
    });

    setPaymentMethod("gpay");
  };

  return (
    <>
      <Header />

      <div
        className="min-h-screen flex items-center justify-center px-4 relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/30 backdrop-blur-sm"></div>

        <div className="relative w-full max-w-lg bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 border border-white/50">
          <h2 className="text-3xl font-semibold text-gray-800 text-center mb-6">
            🧳 Book Your {selectedPackage?.title}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="freshInput"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
              value={formData.email}
              onChange={handleChange}
              className="freshInput"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              value={formData.phone}
              onChange={handleChange}
              className="freshInput"
            />

            <input
              type="text"
              name="destination"
              value={formData.destination}
              readOnly
              className="freshInput bg-gray-100 cursor-not-allowed"
            />

            <input
              type="number"
              name="travelers"
              placeholder="Travelers Count"
              min="1"
              required
              value={formData.travelers}
              onChange={handleChange}
              className="freshInput"
            />

            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="freshInput text-gray-600"
            />

            {/* Total Price */}
            <div className="text-right text-lg font-semibold text-gray-800">
              Total Price: <span className="text-green-600">INR {totalPrice}</span>
            </div>

            {/* Payment Options */}
            <div className="space-y-2 mt-2">
              <h3 className="text-gray-700 font-semibold">Payment Method</h3>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="gpay"
                    checked={paymentMethod === "gpay"}
                    onChange={() => setPaymentMethod("gpay")}
                    className="accent-green-500"
                  />
                  <span>GPay</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="paytm"
                    checked={paymentMethod === "paytm"}
                    onChange={() => setPaymentMethod("paytm")}
                    className="accent-blue-500"
                  />
                  <span>Paytm</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                    className="accent-purple-500"
                  />
                  <span>UPI</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold text-lg shadow-md hover:scale-105 transition"
            >
              Book Now
            </button>
          </form>

          {success && (
            <p className="text-green-700 text-center mt-4 font-medium">{success}</p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BookingForm;
