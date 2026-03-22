/**
 * Search field: leading search icon + full-width Input.
 */
import { memo } from "react";
import Icon from "../atoms/Icon";
import Input from "../atoms/Input";

const SearchInput = memo(function SearchInput({ value, onChange, placeholder = "Search", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Icon
        name="search"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
      />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="pl-9 pr-4"
      />
    </div>
  );
});

export default SearchInput;
