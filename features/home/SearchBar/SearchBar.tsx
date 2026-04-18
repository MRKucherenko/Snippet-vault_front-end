interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <input
      className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-sm text-sm focus:outline-none focus:ring-2 focus:ring-black"
      type="text"
      placeholder="Search"
      value={value}
      onChange={handleChange}
    />
  );
};