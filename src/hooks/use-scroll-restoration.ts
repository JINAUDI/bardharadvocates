import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Store scroll positions for each route
const scrollPositions: Record<string, number> = {};

export function useScrollRestoration() {
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Save scroll position before navigation
    const handleScroll = () => {
      scrollPositions[location.pathname] = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    // Handle scroll restoration on route change
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    // Check if user navigated back (history) by looking at the scroll position
    // If we have a saved position for this route, restore it
    const savedPosition = scrollPositions[location.pathname];

    if (savedPosition !== undefined && savedPosition > 0) {
      // Restore previous scroll position (user went back)
      window.scrollTo(0, savedPosition);
    } else {
      // Scroll to top for new page navigation
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);
}
