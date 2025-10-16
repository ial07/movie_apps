"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Search, X } from "lucide-react";

interface SearchInputProps {
  query: string;
  setQuery: (value: string) => void;
  handleKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  query,
  setQuery,
  handleKeyDown,
  className = "",
}) => {
  return (
    <div className={`relative h-14 ${className}`}>
      <Input
        className="w-full h-full rounded-2xl text-neutral-100 ps-12 border-neutral-600 backdrop-blur-sm bg-neutral-800/40"
        placeholder="Search Movie"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {query && (
        <X
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-500 hover:text-neutral-200 cursor-pointer"
          onClick={() => setQuery("")}
        />
      )}
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500" />
    </div>
  );
};

export default SearchInput;
