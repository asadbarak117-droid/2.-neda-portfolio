import { useEffect, useState, useCallback } from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import Header from "./web/header";
import Home from "./web/home";
import About from "./web/about";
import Contact from "./web/contact";
import Project from "./web/project";
import WinterIntro from "./web/WinterIntro";

import Dashboard from "./admin/Dashboard";
import AdminLogin from "./admin/AdminLogin";
import { apiRequest } from "./lib/api";

// SANTA WELCOME COMPONENT
function SantaWelcome() {
  return (
    <div className="santa-welcome">
      <div className="santa-welcome-message">
        <span>Hi, Welcome! 🎄</span>
        <small>Happy to see you here ✨</small>

        <a
          href="https://wa.me/93791938951"
          target="_blank"
          rel="noopener noreferrer"
          className="santa-whatsapp"
          aria-label="Chat with me on WhatsApp"
        >
          <span>☏</span>
          Chat on WhatsApp
        </a>
      </div>

      <div className="santa-welcome-icon">
        <div className="santa-snow-ring">
          <span>❄</span>
          <span>❄</span>
          <span>❄</span>
          <span>❄</span>
        </div>
        <span className="santa-emoji">🎅</span>
      </div>
    </div>
  );
}

// PUBLIC WEBSITE LAYOUT
function PublicLayout() {
  const [showIntro, setShowIntro] = useState(true);

  const finishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      <Header />

      <Outlet />

      {/* SANTA ON ALL PUBLIC PAGES */}
      <SantaWelcome />

      {/* WINTER INTRO */}
      {showIntro && <WinterIntro onFinish={finishIntro} />}
    </>
  );
}

// ADMIN ACCESS
function AdminAccess() {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    apiRequest("/auth/me")
      .then((result) => {
        if (active) {
          setAdmin(result?.data?.admin || null);
        }
      })
      .catch(() => {
        if (active) {
          setAdmin(null);
        }
      })
      .finally(() => {
        if (active) {
          setChecking(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    try {
      await apiRequest("/auth/logout", {
        method: "POST",
      });

      setAdmin(null);
    } catch (error) {
      alert(error.message || "Logout failed. Please try again.");
    }
  }

  if (checking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#F4F0E2",
          color: "#263746",
          fontWeight: 700,
        }}
      >
        Checking admin session...
      </div>
    );
  }

  if (!admin) {
    return <AdminLogin onLogin={setAdmin} />;
  }

  return <Dashboard admin={admin} onLogout={handleLogout} />;
}

// MAIN APP
function App() {
  return (
    <Routes>
      {/* PUBLIC WEBSITE */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* ADMIN - NO SANTA OR WINTER INTRO */}
      <Route path="/admin" element={<AdminAccess />} />
    </Routes>
  );
}

export default App;
