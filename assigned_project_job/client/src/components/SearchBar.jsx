const SearchBar = ({ value, onChange }) => (
  <input
    type="text"
    className="input"
    placeholder="Search by name or email..."
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default SearchBar;
