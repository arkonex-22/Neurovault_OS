"use client";

import { useState } from "react";

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  return {
    open,
    setOpen,
    query,
    setQuery,
  };
}