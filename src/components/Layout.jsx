import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

// These pages are full screen scenes, so they have no footer
// and the navbar floats on top of them.
const FULLSCREEN_PAGES = ["/", "/gargantua"];

// Shared page frame: navbar on top, page content in the middle, footer at the bottom
function Layout() {
  const { pathname } = useLocation();
  const isFullscreen = FULLSCREEN_PAGES.includes(pathname);

  // Start every new page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-space">
      <Navbar floating={isFullscreen} />
      <main className="flex-1">
        <Outlet />
      </main>
      {!isFullscreen && <Footer />}
    </div>
  );
}

export default Layout;
