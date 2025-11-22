import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { db } from "../firebase"; // ✅ Firebase import
import { collection, addDoc } from "firebase/firestore"; // ✅ Firestore functions

const Contact = () => {
  // ✅ Form ke liye state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Submit function
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        message,
        timestamp: new Date(),
      });
      alert("✅ Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error adding document:", error);
      alert("❌ Something went wrong, please try again.");
    }
    setLoading(false);
  };

  return (
    <div>
      <Header />
      <main className="min-h-screen flex flex-col justify-center items-center bg-blue-50 py-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
        <p className="text-gray-600 mb-8 text-center max-w-xl">
          We'd love to hear from you! Fill out the form below or reach us at
          contact@travelsite.com
        </p>

        {/* ✅ Form Start */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-lg p-8 w-full max-w-md"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-semibold py-2 rounded-lg transition duration-200 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
        {/* ✅ Form End */}
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
