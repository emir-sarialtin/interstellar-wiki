// Controlled dropdown used for filtering and sorting
function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className="block w-full sm:w-auto">
      <span className="mb-1 block text-sm text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-line bg-surface px-4 py-2 text-ink focus:border-accent focus:outline-none sm:w-48"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default FilterSelect;
