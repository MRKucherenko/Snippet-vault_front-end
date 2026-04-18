interface SnippetFilterProps {
  value: string;
  onChange: (value: string) => void;
}

export const SnippetFilter = ({ value, onChange }: SnippetFilterProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="text-gray-500">Filter by tag</span>
      <select
        value={value}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
      >
        <option value="">All</option>
        <option value="link">Link</option>
        <option value="note">Note</option>
        <option value="command">Command</option>
      </select>
    </label>
  );
};