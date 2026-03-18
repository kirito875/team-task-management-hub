import { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");
  const debounced = useDebounce(value);

  useEffect(() => {
    onSearch(debounced);
  }, [debounced]);

  return (
    <input
      placeholder="Search..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}