import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Layout({ children, title }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.log("Logout API error:", error);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        html, body, #root {
          height: 100%;
          font-family: 'Nunito', sans-serif;
          background: #F8F9FB;
        }

        .layout-shell {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }

        .layout-sidebar-placeholder {
          width: 220px;
          min-width: 220px;
          flex-shrink: 0;
        }

        .layout-main {
          flex: 1;
          height: 100vh;
          overflow-y: auto;
          background: #F8F9FB;
          display: flex;
          flex-direction: column;
        }

        .layout-topbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: #fff;
          border-bottom: 1px solid #F0F2F7;
          padding: 0 28px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          flex-shrink: 0;
        }

        .layout-topbar-left h2 {
          font-size: 18px;
          font-weight: 800;
          color: #1A1D23;
          letter-spacing: -0.2px;
        }
        .layout-topbar-left p {
          font-size: 12px;
          color: #8A94A8;
          font-weight: 500;
          margin-top: 1px;
        }

        .layout-topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .layout-user-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #F8F9FB;
          border: 1px solid #F0F2F7;
          border-radius: 10px;
          padding: 6px 12px 6px 8px;
        }
        .layout-user-avatar {
          width: 28px;
          height: 28px;
          background: linear-gradient(135deg, #FF6B35, #FF8C42);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
          color: #fff;
          flex-shrink: 0;
        }
        .layout-user-name {
          font-size: 13px;
          font-weight: 700;
          color: #1A1D23;
        }

        .layout-logout-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          background: #FFF1F1;
          color: #EF4444;
          border: 1px solid #FECACA;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
          transition: background 0.15s, transform 0.15s;
        }
        .layout-logout-btn:hover {
          background: #FEE2E2;
          transform: translateY(-1px);
        }
        .layout-logout-btn:active { transform: translateY(0); }

        .layout-content {
          flex: 1;
        }
      `}</style>

      <div className="layout-shell">
        <Sidebar />
        <div className="layout-sidebar-placeholder" />

        <div className="layout-main">
          <div className="layout-topbar">
            <div className="layout-topbar-left">
              <h2>{title}</h2>
              <p>Welcome back, {user?.name || "Admin"}</p>
            </div>

            <div className="layout-topbar-right">
              {user?.name && (
                <div className="layout-user-chip">
                  <div className="layout-user-avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="layout-user-name">{user.name}</span>
                </div>
              )}

              <button className="layout-logout-btn" onClick={handleLogout}>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                  <path d="M9 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H9M16 17L21 12M21 12L16 7M21 12H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Logout
              </button>
            </div>
          </div>

          <div className="layout-content">
            {children}
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout;