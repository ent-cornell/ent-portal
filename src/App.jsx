import { Suspense, lazy, useLayoutEffect } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Portal from "./components/Portal";
import "./index.css";

// Only downloaded after signing in: they carry the alumni data.
const Directory = lazy(() => import("./components/Directory"));
const Connections = lazy(() => import("./components/Connections"));
const History = lazy(() => import("./components/History"));
const Profile = lazy(() => import("./components/Profile"));
const Account = lazy(() => import("./components/Account"));
const Ventures = lazy(() => import("./components/Ventures"));
const Professionals = lazy(() => import("./components/Professionals"));
const Lineage = lazy(() => import("./components/Lineage"));
const Match = lazy(() => import("./components/Match"));
const Resources = lazy(() => import("./components/Resources"));
const Admin = lazy(() => import("./components/Admin"));

// A new page starts at the top, as after a full load.
function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    if (pathname) window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Any address no route knows: an old or mistyped link. It stays in the portal's frame.
function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>This page doesn't exist or has moved.</p>
      <p className="not-found-links">
        <Link to="/">Member Directory</Link>
      </p>
    </div>
  );
}

// The shell fills the window, so the footer of a short page sits at the bottom.
function Layout() {
  return (
    <div className="site-shell">
      <Header />
      <div className="site-page">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Portal />}>
            <Route index element={<Directory />} />
            <Route path="profile" element={<Profile />} />
            <Route path="ventures" element={<Ventures />} />
            <Route path="professionals" element={<Professionals />} />
            <Route path="lineage" element={<Lineage />} />
            <Route path="match" element={<Match />} />
            <Route path="resources" element={<Resources />} />
            <Route path="connections" element={<Connections />} />
            <Route path="history" element={<History />} />
            <Route path="account" element={<Account />} />
            <Route path="admin" element={<Admin />} />
            {/* Invite links from the API land here; the portal takes the invite out first. */}
            <Route path="join" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
