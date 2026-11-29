// Controlled text input used for searching on the list pages
function SearchBar({ value, onChange, placeholder, label = "Search" }) {
  return (
    <label className="block w-full sm:max-w-xs">
      <span className="mb-1 block text-sm text-muted">{label}</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-line bg-surface px-4 py-2 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
      />
    </label>
  );
}

export default SearchBar;
