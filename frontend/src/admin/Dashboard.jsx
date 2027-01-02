import { useState } from "react";
import {
  Home,
  UserRound,
  Mail,
  ShieldCheck,
  Menu,
  X,
  LogOut,
  FolderKanban,
} from "lucide-react";

import HomeManagement from "./HomeManagement";
import AboutManagement from "./AboutManagement";
import ProjectsManagement from "./ProjectsManagement";
import ContactManagement from "./ContactManagement";

const navigation = [
  { name: "Home", icon: Home },
  { name: "About", icon: UserRound },
  { name: "Projects", icon: FolderKanban },
  { name: "Contact", icon: Mail },
  { name: "Admin", icon: ShieldCheck },
];

function Dashboard({ admin, onLogout }) {
  const [activePage, setActivePage] = useState("Home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await onLogout();
    } finally {
      setLoggingOut(false);
    }
  }

  function handleNavigation(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  function renderPage() {
    switch (activePage) {
      case "Home":
        return <HomeManagement />;

      case "About":
        return <AboutManagement />;

      case "Projects":
        return <ProjectsManagement />;

      case "Contact":
        return <ContactManagement />;

      case "Admin":
        return (
          <div className="nd-placeholder">
            <div className="nd-admin-card">
              <div className="nd-admin-icon">
                <ShieldCheck size={30} />
              </div>

              <h2>Admin Account</h2>

              <p>Manage your administrator account information.</p>

              <div className="nd-admin-info">
                <div>
                  <span>Full Name</span>
                  <strong>{admin?.fullName || "Administrator"}</strong>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>{admin?.email || "Not available"}</strong>
                </div>

                <div>
                  <span>Account Role</span>
                  <strong>{admin?.role || "Admin"}</strong>
                </div>

                <div>
                  <span>Account Status</span>
                  <strong className="nd-account-active">Active</strong>
                </div>
              </div>

              <button
                type="button"
                className="nd-admin-logout"
                onClick={handleLogout}
                disabled={loggingOut}
              >
                <LogOut size={18} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        );

      default:
        return <HomeManagement />;
    }
  }

  return (
    <div className="nd-dashboard">
      <style>{`
        .nd-dashboard {
          display: flex;
          min-height: 100vh;
          background: #F4F0E2;
          color: #263746;
          font-family: inherit;
        }

        .nd-sidebar {
          width: 250px;
          flex-shrink: 0;
          background: #263746;
          color: white;
          padding: 25px 17px;
        }

        .nd-brand {
          font-size: 23px;
          font-weight: 900;
          padding: 8px 12px 30px;
          color: #F4BAA3;
        }

        .nd-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .nd-nav button {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 13px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: #ffffffc7;
          font-size: 14px;
          font-weight: 700;
          text-align: left;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }

        .nd-nav button:hover,
        .nd-nav button.active {
          background: #619DC6;
          color: white;
        }

        .nd-main {
          min-width: 0;
          flex: 1;
        }

        .nd-topbar {
          min-height: 75px;
          padding: 15px 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          background: white;
          border-bottom: 1px solid #26374615;
        }

        .nd-topbar h2 {
          font-size: 20px;
          font-weight: 900;
          margin: 0;
        }

        .nd-topbar-account {
          display: flex;
          align-items: center;
          gap: 15px;
          min-width: 0;
        }

        .nd-topbar-email {
          font-size: 12px;
          font-weight: 700;
          color: #657786;
          overflow-wrap: anywhere;
        }

        .nd-topbar-logout {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 14px;
          border: 0;
          border-radius: 8px;
          background: #F4BAA3;
          color: #263746;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }

        .nd-topbar-logout:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .nd-menu {
          display: none;
          border: 0;
          background: #F4F0E2;
          padding: 9px;
          border-radius: 9px;
          cursor: pointer;
          color: #263746;
        }

        .nd-content {
          min-height: calc(100vh - 75px);
        }

        .nd-placeholder {
          padding: 35px;
        }

        .nd-admin-card {
          max-width: 650px;
          padding: 30px;
          background: white;
          border-radius: 18px;
          box-shadow: 0 10px 35px #2637460d;
        }

        .nd-admin-icon {
          width: 55px;
          height: 55px;
          display: grid;
          place-items: center;
          background: #F4F0E2;
          color: #263746;
          border-radius: 14px;
          margin-bottom: 20px;
        }

        .nd-admin-card h2 {
          font-size: 25px;
          font-weight: 900;
          margin: 0 0 8px;
        }

        .nd-admin-card > p {
          color: #657786;
          margin-bottom: 25px;
        }

        .nd-admin-info {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .nd-admin-info > div {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 17px;
          background: #F4F0E2;
          border-radius: 11px;
          min-width: 0;
        }

        .nd-admin-info span {
          font-size: 12px;
          color: #657786;
          font-weight: 600;
        }

        .nd-admin-info strong {
          font-size: 14px;
          overflow-wrap: anywhere;
        }

        .nd-account-active {
          color: #15803d;
        }

        .nd-admin-logout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          width: 100%;
          margin-top: 25px;
          padding: 14px;
          border: 0;
          border-radius: 10px;
          background: #263746;
          color: white;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
        }

        .nd-admin-logout:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        @media(max-width: 800px) {
          .nd-sidebar {
            position: fixed;
            z-index: 1000;
            top: 0;
            bottom: 0;
            left: 0;
            transform: translateX(-100%);
            transition: transform .25s ease;
          }

          .nd-sidebar.open {
            transform: translateX(0);
          }

          .nd-menu {
            display: grid;
            place-items: center;
            flex-shrink: 0;
          }

          .nd-topbar {
            padding: 15px;
          }

          .nd-topbar h2 {
            font-size: 17px;
          }

          .nd-topbar-account {
            gap: 8px;
          }

          .nd-topbar-email {
            display: none;
          }

          .nd-topbar-logout {
            padding: 9px 11px;
            font-size: 12px;
          }

          .nd-placeholder {
            padding: 20px;
          }

          .nd-admin-card {
            padding: 22px;
          }

          .nd-admin-info {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <aside className={`nd-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="nd-brand">NEDA.DEV</div>

        <nav className="nd-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                type="button"
                className={activePage === item.name ? "active" : ""}
                onClick={() => handleNavigation(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="nd-main">
        <header className="nd-topbar">
          <button
            type="button"
            className="nd-menu"
            aria-label="Toggle navigation"
            onClick={() => setSidebarOpen((previous) => !previous)}
          >
            {sidebarOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <h2>{activePage} Management</h2>

          <div className="nd-topbar-account">
            <span className="nd-topbar-email">{admin?.email}</span>

            <button
              type="button"
              className="nd-topbar-logout"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              <LogOut size={16} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </header>

        <section className="nd-content">{renderPage()}</section>
      </main>
    </div>
  );
}

export default Dashboard;
