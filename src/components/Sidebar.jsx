import { Link, useLocation } from "react-router-dom";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M3 13H11V3H3V13ZM3 21H11V15H3V21ZM13 21H21V11H13V21ZM13 3V9H21V3H13Z" fill="currentColor" opacity="0.15"/>
        <path d="M3 13H11V3H3V13ZM3 21H11V15H3V21ZM13 21H21V11H13V21ZM13 3V9H21V3H13Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
  {
    name: "Guests",
    path: "/guests",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M17 20H22V18C22 16.3431 20.6569 15 19 15C18.0444 15 17.1931 15.4468 16.6438 16.1429M17 20H7M17 20V18C17 17.3438 16.8736 16.717 16.6438 16.1429M7 20H2V18C2 16.3431 3.34315 15 5 15C5.95561 15 6.80686 15.4468 7.35625 16.1429M7 20V18C7 17.3438 7.12642 16.717 7.35625 16.1429M7.35625 16.1429C7.9328 14.8912 9.19952 14 12 14C14.8005 14 16.0672 14.8912 16.6438 16.1429M15 7C15 8.65685 13.6569 10 12 10C10.3431 10 9 8.65685 9 7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7ZM21 10C21 11.1046 20.1046 12 19 12C17.8954 12 17 11.1046 17 10C17 8.89543 17.8954 8 19 8C20.1046 8 21 8.89543 21 10ZM7 10C7 11.1046 6.10457 12 5 12C3.89543 12 3 11.1046 3 10C3 8.89543 3.89543 8 5 8C6.10457 8 7 8.89543 7 10Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Rooms",
    path: "/rooms",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M3 21V7L12 3L21 7V21M3 21H21M3 21H1M21 21H23M9 21V15H15V21M9 10H10M14 10H15M9 14H10M14 14H15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Bookings",
    path: "/bookings",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Payments",
    path: "/payments",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M3 10H21M7 15H8M12 15H13M6 19H18C19.6569 19 21 17.6569 21 16V8C21 6.34315 19.6569 5 18 5H6C4.34315 5 3 6.34315 3 8V16C3 17.6569 4.34315 19 6 19Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Expenses",
    path: "/expenses",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "Report",
    path: "/report",
    icon: (
      <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
        <path d="M18 20V10M12 20V4M6 20V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

function Sidebar() {
  const location = useLocation();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        /* Make the whole app layout fixed sidebar + scrollable content */
        body, #root {
          margin: 0;
          padding: 0;
          height: 100%;
          font-family: 'Nunito', sans-serif;
        }

        .app-shell {
          display: flex;
          height: 100vh;
          overflow: hidden;
        }

        /* SIDEBAR */
        .sidebar {
          width: 220px;
          min-width: 220px;
          height: 100vh;
          background: #fff;
          border-right: 1px solid #F0F2F7;
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 100;
          box-shadow: 2px 0 16px rgba(0,0,0,0.04);
        }

        /* LOGO */
        .sidebar-logo {
          padding: 24px 20px 20px;
          border-bottom: 1px solid #F0F2F7;
        }
        .sidebar-logo-inner {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sidebar-logo-icon {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, #FF6B35, #FF8C42);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 4px 12px rgba(255,107,53,0.3);
          flex-shrink: 0;
        }
        .sidebar-logo-text {
          display: flex;
          flex-direction: column;
        }
        .sidebar-logo-name {
          font-size: 15px;
          font-weight: 800;
          color: #1A1D23;
          line-height: 1.2;
          letter-spacing: -0.2px;
        }
        .sidebar-logo-sub {
          font-size: 11px;
          color: #8A94A8;
          font-weight: 600;
        }

        /* MENU */
        .sidebar-menu {
          flex: 1;
          padding: 16px 12px;
          overflow-y: auto;
        }
        .sidebar-menu-label {
          font-size: 10px;
          font-weight: 800;
          color: #B0B8CC;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 0 8px;
          margin-bottom: 8px;
          margin-top: 4px;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 11px;
          text-decoration: none;
          padding: 11px 12px;
          border-radius: 12px;
          margin-bottom: 4px;
          color: #6B7280;
          font-size: 14px;
          font-weight: 600;
          transition: background 0.15s, color 0.15s;
          position: relative;
        }
        .sidebar-link:hover {
          background: #FFF1EB;
          color: #FF6B35;
        }
        .sidebar-link.active {
          background: #FFF1EB;
          color: #FF6B35;
        }
        .sidebar-link.active .sidebar-link-icon {
          color: #FF6B35;
        }
        .sidebar-link.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 3px;
          height: 60%;
          background: #FF6B35;
          border-radius: 0 3px 3px 0;
        }
        .sidebar-link-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          flex-shrink: 0;
          color: #B0B8CC;
          transition: color 0.15s;
        }
        .sidebar-link:hover .sidebar-link-icon {
          color: #FF6B35;
        }

        /* FOOTER */
        .sidebar-footer {
          padding: 14px 12px 18px;
          border-top: 1px solid #F0F2F7;
        }
        .sidebar-footer-user {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 12px;
          background: #F8F9FB;
        }
        .sidebar-avatar {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #FF6B35, #FF8C42);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 15px;
          flex-shrink: 0;
        }
        .sidebar-user-info {
          flex: 1;
          min-width: 0;
        }
        .sidebar-user-name {
          font-size: 13px;
          font-weight: 700;
          color: #1A1D23;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .sidebar-user-role {
          font-size: 11px;
          color: #8A94A8;
          font-weight: 600;
        }

        /* main content is handled by Layout.jsx */
      `}</style>

      <div className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-inner">
            <div className="sidebar-logo-icon">🏨</div>
            <div className="sidebar-logo-text">
              <span className="sidebar-logo-name">Hotel System</span>
              <span className="sidebar-logo-sub">Management</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="sidebar-menu">
          <div className="sidebar-menu-label">Main</div>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link${location.pathname === item.path ? " active" : ""}`}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Footer user */}
        <div className="sidebar-footer">
          <div className="sidebar-footer-user">
            <div className="sidebar-avatar">👤</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">Admin</div>
              <div className="sidebar-user-role">Hotel Manager</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sidebar;