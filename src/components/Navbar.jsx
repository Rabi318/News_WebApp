import { useState } from "react";
import { Menu, X } from "lucide-react";

const categories = [
  "business",
  "sports",
  "technology",
  "health",
  "entertainment",
  "science",
];

const countries = [
  { code: "us", name: "United States" },
  { code: "in", name: "India" },
  { code: "gb", name: "United Kingdom" },
  { code: "au", name: "Australia" },
  { code: "ca", name: "Canada" },
];

const Navbar = ({ onCategoryChange, onSearch, onCountryChange }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setSearchTerm("");
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-xl font-bold">NewsPortal</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              className="capitalize hover:text-yellow-400 transition"
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}

          {/* Country Selector */}
          <select
            onChange={(e) => onCountryChange(e.target.value)}
            className="px-3 py-2 rounded-lg text-white bg-gray-700"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center bg-white gap-2 rounded-md"
          >
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 rounded-lg text-black w-64"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg font-semibold text-black"
            >
              Search
            </button>
          </form>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className="capitalize block text-left hover:text-yellow-400 transition"
              onClick={() => {
                onCategoryChange(cat);
                setIsOpen(false);
              }}
            >
              {cat}
            </button>
          ))}

          {/* Country Selector Mobile */}
          <select
            onChange={(e) => onCountryChange(e.target.value)}
            className="px-3 py-2 rounded-lg text-black w-full mt-2"
          >
            {countries.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>

          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 mt-4"
          >
            <input
              type="text"
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-3 py-2 rounded-lg text-black w-full"
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-lg font-semibold text-black"
            >
              Go
            </button>
          </form>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
