import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./web/header";
import Home from "./web/home";
import About from "./web/about";
import Contact from "./web/contact";
import Dashboard from "./admin/Dashboard";
import AdminLogin from "./admin/AdminLogin";
import { apiRequest } from "./lib/api";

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
        if (active) setAdmin(null);
      })
      .finally(() => {
        if (active) setChecking(false);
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

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Header />
            <Home />
          </>
        }
      />

      <Route
        path="/about"
        element={
          <>
            <Header />
            <About />
          </>
        }
      />

      <Route
        path="/contact"
        element={
          <>
            <Header />
            <Contact />
          </>
        }
      />

      <Route path="/admin" element={<AdminAccess />} />
    </Routes>
  );
}

export default App;
