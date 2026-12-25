"use client";

import { useEffect } from "react";

/**
 * Updates <html lang> to "en-US" while /pos-software-usa/ is active,
 * restoring the previous value on unmount so other routes remain unchanged.
 */
export function UsaLangSync() {
  useEffect(() => {
    const html = document.documentElement;
    const previousLang = html.lang || "en";
    html.lang = "en-US";
    return () => {
      html.lang = previousLang;
    };
  }, []);

  return null;
}
