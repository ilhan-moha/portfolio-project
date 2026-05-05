

  function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {searchTerm && (
        <button onClick={() => setSearchTerm("")}>
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchBar;

