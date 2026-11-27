import { useEffect } from "react";

const BASE = "Shariful Aman | Software Developer";

export default function useDocumentTitle(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Shariful Aman` : BASE;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [title, description]);
}
