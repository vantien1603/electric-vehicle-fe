import { useState, useEffect } from "react";

export default function useDropdownManager() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const isOpen = (key) => openDropdown === key;

  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const stopPropagation = (e) => e.stopPropagation();

  return { openDropdown, toggleDropdown, isOpen, stopPropagation };
}
