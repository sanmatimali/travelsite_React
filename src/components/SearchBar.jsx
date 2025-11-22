import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [term, setTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(term);
  };

  return (
    <form onSubmit={handleSearch} className="flex justify-center mt-10">
      <input
        type="text"
        placeholder="Search packages..."
        value={term}
        onChange={e => setTerm(e.target.value)}
        className="border p-2 rounded w-1/3 mr-2"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
