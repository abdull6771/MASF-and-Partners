import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { renderPageHead } from "./pageMetadata.js";

export default function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const origin = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, "") || window.location.origin;
    document.head.querySelectorAll("[data-page-meta]").forEach((tag) => tag.remove());
    document.head.insertAdjacentHTML("beforeend", renderPageHead(pathname, origin));
  }, [pathname]);
}
