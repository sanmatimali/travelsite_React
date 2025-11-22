import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-blue-300 py-16 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
      <p className="mb-6">Get the latest travel deals and tips directly in your inbox.</p>
      {submitted ? (
        <p className="font-bold">Thank you for subscribing!</p>
      ) : (
        <form onSubmit={handleSubmit} className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="p-2 rounded text-black w-1/3 mr-2"
            required
          />
          <button type="submit" className="bg-white text-blue-300 px-4 py-2 rounded hover:bg-gray-200">
            Subscribe
          </button>
        </form>
      )}
    </section>
  );
};

export default Newsletter;
