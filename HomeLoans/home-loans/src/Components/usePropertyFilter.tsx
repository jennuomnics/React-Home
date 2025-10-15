import { useState, useMemo } from "react";
import type { Property } from "../Slices/propertySlice";

export const usePropertyFilter = (properties: Property[]) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [sortOrder, setSortOrder] = useState("");

  const filteredProperties = useMemo(() => {
    let result = [...properties];

    if (searchTerm) {
      result = result.filter((p) =>
        p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category) result = result.filter((p) => p.category === category);

    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value !== "" && value !== null) {
        result = result.filter((p) => {
          if (typeof p[key] === "boolean") return p[key] === value;
          return p[key] === value;
        });
      }
    });

    if (sortOrder === "asc") result.sort((a, b) => a.price - b.price);
    if (sortOrder === "desc") result.sort((a, b) => b.price - a.price);

    return result;
  }, [properties, searchTerm, category, filters, sortOrder]);

  const clearFilters = () => {
    setSearchTerm("");
    setCategory("");
    setFilters({});
    setSortOrder("");
  };

  return {
    searchTerm,
    setSearchTerm,
    category,
    setCategory,
    filters,
    setFilters,
    sortOrder,
    setSortOrder,
    filteredProperties,
    clearFilters,
  };
};
