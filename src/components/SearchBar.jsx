import { Search, X } from 'lucide-react';

// Controlled search bar that filters the food menu in real time by dish name.
function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <label htmlFor="food-search" className="sr-only">
        Search food by name
      </label>
      <Search size={18} className="search-icon" aria-hidden="true" />
      {/* Keep input value synced with searchTerm state in App.jsx. */}
      <input
        id="food-search"
        type="text"
        className="search-input"
        placeholder="Search food by name (e.g., Fried Rice, Burger)..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
      {/* Show a clear button only while the user has typed text. */}
      {searchTerm && (
        <button
          type="button"
          className="search-clear"
          onClick={() => onSearch('')}
          aria-label="Clear search"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
