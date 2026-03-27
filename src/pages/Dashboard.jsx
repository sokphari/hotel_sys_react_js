import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

const cardConfigs = [
  {
    key: "total_guests",
    label: "Total Guests",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path d="M17 20H22V18C22 16.3431 20.6569 15 19 15C18.0444 15 17.1931 15.4468 16.6438 16.1429M17 20H7M17 20V18C17 17.3438 16.8736 16.717 16.6438 16.1429M7 20H2V18C2 16.3431 3.34315 15 5 15C5.95561 15 6.80686 15.4468 7.35625 16.1429M7 20V18C7 17.3438 7.12642 16.717 7.35625 16.1429M7.35625 16.1429C7.9328 14.8912 9.19952 14 12 14C14.8005 14 16.0672 14.8912 16.6438 16.1429M15 7C15 8.65685 13.6569 10 12 10C10.3431 10 9 8.65685 9 7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7ZM21 10C21 11.1046 20.1046 12 19 12C17.8954 12 17 11.1046 17 10C17 8.89543 17.8954 8 19 8C20.1046 8 21 8.89543 21 10ZM7 10C7 11.1046 6.10457 12 5 12C3.89543 12 3 11.1046 3 10C3 8.89543 3.89543 8 5 8C6.10457 8 7 8.89543 7 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#FF6B35",
    bg: "#FFF1EB",
  },
  {
    key: "total_rooms",
    label: "Total Rooms",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path d="M3 21V7L12 3L21 7V21M3 21H21M3 21H1M21 21H23M9 21V15H15V21M9 10H10M14 10H15M9 14H10M14 14H15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#22C55E",
    bg: "#EDFFF4",
  },
  {
    key: "total_bookings",
    label: "Total Bookings",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
  {
    key: "total_payments",
    label: "Total Payments",
    icon: (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path d="M3 10H21M7 15H8M12 15H13M6 19H18C19.6569 19 21 17.6569 21 16V8C21 6.34315 19.6569 5 18 5H6C4.34315 5 3 6.34315 3 8V16C3 17.6569 4.34315 19 6 19Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
];

const secondRowConfigs = [
  {
    key: "available_rooms",
    label: "Available Rooms",
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#22C55E",
    badgeColor: "#22C55E",
    trend: "available",
  },
  {
    key: "occupied_rooms",
    label: "Occupied Rooms",
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path d="M12 9V12M12 15H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#FF6B35",
    badgeColor: "#FF6B35",
    trend: "occupied",
  },
  {
    key: "total_revenue",
    label: "Total Revenue",
    prefix: "$",
    icon: (
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path d="M12 2V22M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#8B5CF6",
    badgeColor: "#8B5CF6",
    trend: "revenue",
    wide: true,
  },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    total_guests: 0,
    total_rooms: 0,
    total_bookings: 0,
    total_payments: 0,
    available_rooms: 0,
    occupied_rooms: 0,
    total_revenue: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchStats = async () => {
    try {
      setRefreshing(true);
      const response = await api.get("/dashboard-stats");
      setStats(response.data);
    } catch (error) {
      console.log("Error fetching dashboard stats:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <Layout title="Dashboard">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');

        .dash-root {
          font-family: 'Nunito', sans-serif;
          background: #F8F9FB;
          min-height: 100%;
          padding: 28px 32px;
          box-sizing: border-box;
        }

        .dash-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 28px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .dash-title-block h1 {
          font-size: 26px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0 0 4px;
          letter-spacing: -0.3px;
        }

        .dash-title-block p {
          font-size: 14px;
          color: #8A94A8;
          margin: 0;
          font-weight: 500;
        }

        .dash-refresh-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #FF6B35;
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          font-family: 'Nunito', sans-serif;
          transition: background 0.2s, transform 0.15s;
          box-shadow: 0 4px 14px rgba(255, 107, 53, 0.3);
        }
        .dash-refresh-btn:hover {
          background: #e85c26;
          transform: translateY(-1px);
        }
        .dash-refresh-btn:active { transform: translateY(0); }
        .dash-refresh-btn svg {
          transition: transform 0.5s;
        }
        .dash-refresh-btn.spinning svg {
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        /* TOP STAT CARDS */
        .dash-top-cards {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 18px;
        }

        .dash-stat-card {
          background: #fff;
          border-radius: 16px;
          padding: 20px 22px;
          display: flex;
          align-items: center;
          gap: 16px;
          border: 1px solid #F0F2F7;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
          transition: box-shadow 0.2s, transform 0.2s;
          animation: fadeSlideUp 0.4s ease both;
        }
        .dash-stat-card:hover {
          box-shadow: 0 8px 28px rgba(0,0,0,0.09);
          transform: translateY(-2px);
        }
        .dash-stat-card:nth-child(1) { animation-delay: 0.05s; }
        .dash-stat-card:nth-child(2) { animation-delay: 0.10s; }
        .dash-stat-card:nth-child(3) { animation-delay: 0.15s; }
        .dash-stat-card:nth-child(4) { animation-delay: 0.20s; }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .dash-stat-icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .dash-stat-info { flex: 1; min-width: 0; }
        .dash-stat-label {
          font-size: 13px;
          color: #8A94A8;
          font-weight: 600;
          margin: 0 0 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .dash-stat-value {
          font-size: 26px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0;
          letter-spacing: -0.5px;
          line-height: 1.1;
        }

        /* BOTTOM METRIC CARDS */
        .dash-metric-cards {
          display: grid;
          grid-template-columns: 1fr 1fr 2fr;
          gap: 18px;
          margin-bottom: 28px;
        }

        .dash-metric-card {
          background: #fff;
          border-radius: 16px;
          padding: 22px 24px;
          border: 1px solid #F0F2F7;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
          transition: box-shadow 0.2s, transform 0.2s;
          animation: fadeSlideUp 0.4s ease both;
          position: relative;
          overflow: hidden;
        }
        .dash-metric-card:hover {
          box-shadow: 0 8px 28px rgba(0,0,0,0.09);
          transform: translateY(-2px);
        }
        .dash-metric-card:nth-child(1) { animation-delay: 0.25s; }
        .dash-metric-card:nth-child(2) { animation-delay: 0.30s; }
        .dash-metric-card:nth-child(3) { animation-delay: 0.35s; }

        .dash-metric-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 14px;
        }
        .dash-metric-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dash-metric-badge {
          font-size: 12px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 20px;
          color: #fff;
        }

        .dash-metric-value {
          font-size: 30px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0 0 4px;
          letter-spacing: -0.5px;
        }
        .dash-metric-label {
          font-size: 13px;
          color: #8A94A8;
          font-weight: 600;
          margin: 0 0 14px;
        }
        .dash-metric-bar-track {
          height: 6px;
          background: #F0F2F7;
          border-radius: 99px;
          overflow: hidden;
        }
        .dash-metric-bar-fill {
          height: 100%;
          border-radius: 99px;
          transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
        }

        /* Wide revenue card extras */
        .dash-revenue-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 18px;
        }
        .dash-rev-sub {
          background: #F8F9FB;
          border-radius: 12px;
          padding: 14px 16px;
        }
        .dash-rev-sub-label {
          font-size: 12px;
          color: #8A94A8;
          font-weight: 600;
          margin: 0 0 4px;
        }
        .dash-rev-sub-val {
          font-size: 20px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0;
        }

        /* LOADING */
        .dash-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 300px;
          gap: 16px;
        }
        .dash-spinner {
          width: 40px;
          height: 40px;
          border: 3px solid #F0F2F7;
          border-top-color: #FF6B35;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        .dash-loading p {
          color: #8A94A8;
          font-size: 14px;
          font-weight: 600;
          margin: 0;
        }

        /* WELCOME BANNER */
        .dash-welcome {
          background: linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%);
          border-radius: 18px;
          padding: 22px 28px;
          margin-bottom: 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 6px 24px rgba(255, 107, 53, 0.28);
          animation: fadeSlideUp 0.4s ease both;
          overflow: hidden;
          position: relative;
        }
        .dash-welcome::before {
          content: '';
          position: absolute;
          top: -40px; right: -40px;
          width: 160px; height: 160px;
          background: rgba(255,255,255,0.08);
          border-radius: 50%;
        }
        .dash-welcome::after {
          content: '';
          position: absolute;
          bottom: -60px; right: 60px;
          width: 200px; height: 200px;
          background: rgba(255,255,255,0.05);
          border-radius: 50%;
        }
        .dash-welcome-text h2 {
          font-size: 20px;
          font-weight: 800;
          color: #fff;
          margin: 0 0 6px;
        }
        .dash-welcome-text p {
          font-size: 14px;
          color: rgba(255,255,255,0.82);
          margin: 0;
          font-weight: 500;
        }
        .dash-welcome-icon {
          font-size: 48px;
          line-height: 1;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1100px) {
          .dash-top-cards { grid-template-columns: repeat(2, 1fr); }
          .dash-metric-cards { grid-template-columns: 1fr 1fr; }
          .dash-metric-card:nth-child(3) { grid-column: span 2; }
        }
        @media (max-width: 640px) {
          .dash-root { padding: 16px; }
          .dash-top-cards { grid-template-columns: 1fr 1fr; }
          .dash-metric-cards { grid-template-columns: 1fr; }
          .dash-metric-card:nth-child(3) { grid-column: span 1; }
        }
      `}</style>

      <div className="dash-root">
        {/* Header */}
        <div className="dash-header">
          <div className="dash-title-block">
            <h1>Dashboard</h1>
            <p>នេះគឺជា dashboard សង្ខេបទិន្នន័យប្រព័ន្ធរបស់អ្នក។</p>
          </div>
          <button
            className={`dash-refresh-btn${refreshing ? " spinning" : ""}`}
            onClick={fetchStats}
          >
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
              <path d="M4 4V9H9M20 20V15H15M20.4899 9C19.5595 6.17273 17.2892 3.96359 14.4264 3.10896C11.5636 2.25432 8.47281 2.86186 6.19786 4.73212C3.9229 6.60237 2.74997 9.4891 3.05044 12.4121C3.3509 15.3351 5.08221 17.9484 7.65685 19.4853C10.2315 21.0222 13.3818 21.2939 16.1716 20.2265C18.9613 19.1592 21.0948 16.8777 21.87 14.02" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Refresh
          </button>
        </div>

        {/* Welcome Banner */}
        <div className="dash-welcome">
          <div className="dash-welcome-text">
            <h2>សូមស្វាគមន៍មកកាន់ Hotel Management System</h2>
            <p>Overview of your hotel operations at a glance.</p>
          </div>
          <div className="dash-welcome-icon">🏨</div>
        </div>

        {loading ? (
          <div className="dash-loading">
            <div className="dash-spinner" />
            <p>Loading dashboard data...</p>
          </div>
        ) : (
          <>
            {/* Top 4 Stat Cards */}
            <div className="dash-top-cards">
              {cardConfigs.map((cfg) => (
                <div className="dash-stat-card" key={cfg.key}>
                  <div
                    className="dash-stat-icon"
                    style={{ background: cfg.bg, color: cfg.color }}
                  >
                    {cfg.icon}
                  </div>
                  <div className="dash-stat-info">
                    <p className="dash-stat-label">{cfg.label}</p>
                    <p className="dash-stat-value">{stats[cfg.key]}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Metric Cards */}
            <div className="dash-metric-cards">
              {/* Available Rooms */}
              <div className="dash-metric-card">
                <div className="dash-metric-top">
                  <div
                    className="dash-metric-icon-wrap"
                    style={{ background: "#EDFFF4", color: "#22C55E" }}
                  >
                    {secondRowConfigs[0].icon}
                  </div>
                  <span
                    className="dash-metric-badge"
                    style={{ background: "#22C55E" }}
                  >
                    Available
                  </span>
                </div>
                <p className="dash-metric-value">{stats.available_rooms}</p>
                <p className="dash-metric-label">Available Rooms</p>
                <div className="dash-metric-bar-track">
                  <div
                    className="dash-metric-bar-fill"
                    style={{
                      width: stats.total_rooms
                        ? `${Math.round((stats.available_rooms / stats.total_rooms) * 100)}%`
                        : "0%",
                      background: "#22C55E",
                    }}
                  />
                </div>
              </div>

              {/* Occupied Rooms */}
              <div className="dash-metric-card">
                <div className="dash-metric-top">
                  <div
                    className="dash-metric-icon-wrap"
                    style={{ background: "#FFF1EB", color: "#FF6B35" }}
                  >
                    {secondRowConfigs[1].icon}
                  </div>
                  <span
                    className="dash-metric-badge"
                    style={{ background: "#FF6B35" }}
                  >
                    Occupied
                  </span>
                </div>
                <p className="dash-metric-value">{stats.occupied_rooms}</p>
                <p className="dash-metric-label">Occupied Rooms</p>
                <div className="dash-metric-bar-track">
                  <div
                    className="dash-metric-bar-fill"
                    style={{
                      width: stats.total_rooms
                        ? `${Math.round((stats.occupied_rooms / stats.total_rooms) * 100)}%`
                        : "0%",
                      background: "#FF6B35",
                    }}
                  />
                </div>
              </div>

              {/* Total Revenue - Wide */}
              <div className="dash-metric-card">
                <div className="dash-metric-top">
                  <div
                    className="dash-metric-icon-wrap"
                    style={{ background: "#F3EEFF", color: "#8B5CF6" }}
                  >
                    {secondRowConfigs[2].icon}
                  </div>
                  <span
                    className="dash-metric-badge"
                    style={{ background: "#8B5CF6" }}
                  >
                    Revenue
                  </span>
                </div>
                <p className="dash-metric-value">${stats.total_revenue.toLocaleString()}</p>
                <p className="dash-metric-label">Total Revenue</p>
                <div className="dash-revenue-grid">
                  <div className="dash-rev-sub">
                    <p className="dash-rev-sub-label">Rooms Booked</p>
                    <p className="dash-rev-sub-val" style={{ color: "#3B82F6" }}>
                      {stats.total_bookings}
                    </p>
                  </div>
                  <div className="dash-rev-sub">
                    <p className="dash-rev-sub-label">Payments</p>
                    <p className="dash-rev-sub-val" style={{ color: "#22C55E" }}>
                      {stats.total_payments}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}