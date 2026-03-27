import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Report() {
  const [data, setData] = useState({ total_sales: 0, total_expenses: 0, net_profit: 0 });
  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      const res = await api.get("/financial-report");
      setData(res.data);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReport(); }, []);

  const profitMargin = data.total_sales > 0
    ? Math.round((data.net_profit / data.total_sales) * 100)
    : 0;

  const expenseRatio = data.total_sales > 0
    ? Math.round((data.total_expenses / data.total_sales) * 100)
    : 0;

  return (
    <Layout title="Financial Report">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
        .rp-root { font-family:'Nunito',sans-serif; background:#F8F9FB; min-height:100%; padding:28px 32px; box-sizing:border-box; }

        .rp-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:28px; flex-wrap:wrap; gap:12px; }
        .rp-header-left h1 { font-size:24px; font-weight:800; color:#1A1D23; margin:0 0 3px; letter-spacing:-0.3px; }
        .rp-header-left p { font-size:13px; color:#8A94A8; margin:0; font-weight:500; }
        .rp-refresh-btn { display:flex; align-items:center; gap:7px; background:#FF6B35; color:#fff; border:none; border-radius:10px; padding:10px 20px; font-size:14px; font-weight:700; cursor:pointer; font-family:'Nunito',sans-serif; box-shadow:0 4px 14px rgba(255,107,53,0.3); transition:background 0.15s,transform 0.15s; }
        .rp-refresh-btn:hover { background:#e85c26; transform:translateY(-1px); }

        /* MAIN METRIC CARDS */
        .rp-cards { display:grid; grid-template-columns:repeat(3,1fr); gap:18px; margin-bottom:22px; }

        .rp-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:24px 26px; animation:rpFade 0.4s ease both; transition:box-shadow 0.2s,transform 0.2s; }
        .rp-card:hover { box-shadow:0 8px 28px rgba(0,0,0,0.09); transform:translateY(-2px); }
        .rp-card:nth-child(1){animation-delay:0.05s} .rp-card:nth-child(2){animation-delay:0.10s} .rp-card:nth-child(3){animation-delay:0.15s}
        @keyframes rpFade { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        .rp-card-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:16px; }
        .rp-card-icon { width:46px; height:46px; border-radius:13px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .rp-card-badge { font-size:12px; font-weight:700; padding:4px 10px; border-radius:20px; }
        .rp-card-value { font-size:32px; font-weight:800; color:#1A1D23; letter-spacing:-0.5px; margin:0 0 4px; line-height:1.1; }
        .rp-card-label { font-size:13px; color:#8A94A8; font-weight:600; margin:0 0 16px; }
        .rp-card-bar-track { height:6px; background:#F0F2F7; border-radius:99px; overflow:hidden; }
        .rp-card-bar-fill { height:100%; border-radius:99px; transition:width 1.2s cubic-bezier(0.4,0,0.2,1); }

        /* BREAKDOWN PANEL */
        .rp-breakdown { display:grid; grid-template-columns:1fr 1fr; gap:18px; margin-bottom:22px; }

        .rp-panel { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:22px 24px; animation:rpFade 0.4s ease 0.2s both; }
        .rp-panel-title { display:flex; align-items:center; gap:9px; margin-bottom:18px; }
        .rp-panel-title-icon { width:32px; height:32px; border-radius:9px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
        .rp-panel-title h2 { font-size:15px; font-weight:800; color:#1A1D23; margin:0; }

        .rp-ratio-row { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
        .rp-ratio-label { font-size:13px; color:#6B7280; font-weight:600; }
        .rp-ratio-val { font-size:13px; font-weight:800; color:#1A1D23; }
        .rp-big-ratio { font-size:42px; font-weight:800; letter-spacing:-1px; margin:8px 0 4px; }
        .rp-ratio-sub { font-size:13px; color:#8A94A8; font-weight:500; }

        .rp-profit-positive { color:#16A34A; }
        .rp-profit-negative { color:#EF4444; }

        /* SUMMARY ROW */
        .rp-summary { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:22px 24px; animation:rpFade 0.4s ease 0.3s both; }
        .rp-summary-title { display:flex; align-items:center; gap:9px; margin-bottom:18px; }
        .rp-summary-title h2 { font-size:15px; font-weight:800; color:#1A1D23; margin:0; }
        .rp-summary-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
        .rp-summary-item { background:#F8F9FB; border-radius:12px; padding:16px 18px; }
        .rp-summary-item-label { font-size:11px; font-weight:800; color:#8A94A8; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:6px; }
        .rp-summary-item-val { font-size:22px; font-weight:800; color:#1A1D23; letter-spacing:-0.3px; }

        /* LOADING */
        .rp-loading { display:flex; align-items:center; justify-content:center; min-height:300px; gap:14px; flex-direction:column; }
        .rp-spinner { width:36px; height:36px; border:3px solid #F0F2F7; border-top-color:#FF6B35; border-radius:50%; animation:rpSpin 0.8s linear infinite; }
        @keyframes rpSpin { to{transform:rotate(360deg)} }
        .rp-loading p { font-size:14px; color:#8A94A8; font-weight:600; margin:0; }

        @media(max-width:900px){ .rp-cards{grid-template-columns:1fr 1fr;} .rp-cards .rp-card:nth-child(3){grid-column:span 2;} .rp-breakdown{grid-template-columns:1fr;} .rp-summary-grid{grid-template-columns:1fr 1fr;} }
        @media(max-width:600px){ .rp-root{padding:16px;} .rp-cards{grid-template-columns:1fr;} .rp-cards .rp-card:nth-child(3){grid-column:span 1;} .rp-summary-grid{grid-template-columns:1fr;} }
      `}</style>

      <div className="rp-root">
        <div className="rp-header">
          <div className="rp-header-left">
            <h1>Financial Report</h1>
            <p>Sales vs Expenses overview</p>
          </div>
          <button className="rp-refresh-btn" onClick={fetchReport}>
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path d="M4 4V9H9M20 20V15H15M20.49 9C19.56 6.17 17.29 3.96 14.43 3.11C11.56 2.25 8.47 2.86 6.2 4.73C3.92 6.6 2.75 9.49 3.05 12.41C3.35 15.34 5.08 17.95 7.66 19.49C10.23 21.02 13.38 21.29 16.17 20.23C18.96 19.16 21.09 16.88 21.87 14.02" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="rp-loading">
            <div className="rp-spinner"/>
            <p>Loading financial data...</p>
          </div>
        ) : (
          <>
            {/* Top 3 metric cards */}
            <div className="rp-cards">
              {/* Total Sales */}
              <div className="rp-card">
                <div className="rp-card-top">
                  <div className="rp-card-icon" style={{background:"#EDFFF4", color:"#16A34A"}}>
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M12 2V22M17 5H9.5C8.57 5 7.68 5.37 7.03 6.03C6.37 6.68 6 7.57 6 8.5C6 9.43 6.37 10.32 7.03 10.97C7.68 11.63 8.57 12 9.5 12H14.5C15.43 12 16.32 12.37 16.97 13.03C17.63 13.68 18 14.57 18 15.5C18 16.43 17.63 17.32 16.97 17.97C16.32 18.63 15.43 19 14.5 19H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span className="rp-card-badge" style={{background:"#EDFFF4", color:"#16A34A"}}>Revenue</span>
                </div>
                <p className="rp-card-value">${Number(data.total_sales).toLocaleString()}</p>
                <p className="rp-card-label">Total Sales</p>
                <div className="rp-card-bar-track">
                  <div className="rp-card-bar-fill" style={{width:"100%", background:"#16A34A"}}/>
                </div>
              </div>

              {/* Total Expenses */}
              <div className="rp-card">
                <div className="rp-card-top">
                  <div className="rp-card-icon" style={{background:"#FFF1F1", color:"#EF4444"}}>
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M3 10H21M7 15H8M12 15H13M6 19H18C19.6569 19 21 17.6569 21 16V8C21 6.34315 19.6569 5 18 5H6C4.34315 5 3 6.34315 3 8V16C3 17.6569 4.34315 19 6 19Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span className="rp-card-badge" style={{background:"#FFF1F1", color:"#EF4444"}}>Expenses</span>
                </div>
                <p className="rp-card-value">${Number(data.total_expenses).toLocaleString()}</p>
                <p className="rp-card-label">Total Expenses</p>
                <div className="rp-card-bar-track">
                  <div className="rp-card-bar-fill" style={{width: data.total_sales > 0 ? `${Math.min(expenseRatio,100)}%` : "0%", background:"#EF4444"}}/>
                </div>
              </div>

              {/* Net Profit */}
              <div className="rp-card">
                <div className="rp-card-top">
                  <div className="rp-card-icon" style={{background: data.net_profit >= 0 ? "#F3EEFF" : "#FFF1F1", color: data.net_profit >= 0 ? "#8B5CF6" : "#EF4444"}}>
                    <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span className="rp-card-badge" style={{background: data.net_profit >= 0 ? "#F3EEFF" : "#FFF1F1", color: data.net_profit >= 0 ? "#8B5CF6" : "#EF4444"}}>
                    {data.net_profit >= 0 ? "Profit" : "Loss"}
                  </span>
                </div>
                <p className={`rp-card-value ${data.net_profit >= 0 ? "rp-profit-positive" : "rp-profit-negative"}`}>
                  {data.net_profit >= 0 ? "+" : ""}${Number(data.net_profit).toLocaleString()}
                </p>
                <p className="rp-card-label">Net Profit</p>
                <div className="rp-card-bar-track">
                  <div className="rp-card-bar-fill" style={{width:`${Math.min(Math.abs(profitMargin),100)}%`, background: data.net_profit >= 0 ? "#8B5CF6" : "#EF4444"}}/>
                </div>
              </div>
            </div>

            {/* Breakdown panels */}
            <div className="rp-breakdown">
              {/* Profit Margin */}
              <div className="rp-panel">
                <div className="rp-panel-title">
                  <div className="rp-panel-title-icon" style={{background:"#F3EEFF", color:"#8B5CF6"}}>
                    <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h2>Profit Margin</h2>
                </div>
                <p className={`rp-big-ratio ${data.net_profit >= 0 ? "rp-profit-positive" : "rp-profit-negative"}`}>
                  {profitMargin}%
                </p>
                <p className="rp-ratio-sub">of total sales retained as profit</p>
                <div style={{marginTop:16}}>
                  <div className="rp-card-bar-track">
                    <div className="rp-card-bar-fill" style={{width:`${Math.min(Math.abs(profitMargin),100)}%`, background: data.net_profit >= 0 ? "#8B5CF6" : "#EF4444"}}/>
                  </div>
                </div>
              </div>

              {/* Expense Ratio */}
              <div className="rp-panel">
                <div className="rp-panel-title">
                  <div className="rp-panel-title-icon" style={{background:"#FFF1F1", color:"#EF4444"}}>
                    <svg width="17" height="17" fill="none" viewBox="0 0 24 24"><path d="M12 9V12M12 15H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                  </div>
                  <h2>Expense Ratio</h2>
                </div>
                <p className="rp-big-ratio" style={{color:"#EF4444"}}>{expenseRatio}%</p>
                <p className="rp-ratio-sub">of total sales spent on expenses</p>
                <div style={{marginTop:16}}>
                  <div className="rp-card-bar-track">
                    <div className="rp-card-bar-fill" style={{width:`${Math.min(expenseRatio,100)}%`, background:"#EF4444"}}/>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary row */}
            <div className="rp-summary">
              <div className="rp-summary-title">
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 5.55228 9.44772 6 10 6H14C14.5523 6 15 5.55228 15 5M9 5C9 4.44772 9.44772 4 10 4H14C14.5523 4 15 4.44772 15 5M12 12H15M12 16H15M9 12H9.01M9 16H9.01" stroke="#8A94A8" strokeWidth="1.8" strokeLinecap="round"/></svg>
                <h2>Summary</h2>
              </div>
              <div className="rp-summary-grid">
                <div className="rp-summary-item">
                  <div className="rp-summary-item-label">Total Sales</div>
                  <div className="rp-summary-item-val" style={{color:"#16A34A"}}>${Number(data.total_sales).toLocaleString()}</div>
                </div>
                <div className="rp-summary-item">
                  <div className="rp-summary-item-label">Total Expenses</div>
                  <div className="rp-summary-item-val" style={{color:"#EF4444"}}>${Number(data.total_expenses).toLocaleString()}</div>
                </div>
                <div className="rp-summary-item">
                  <div className="rp-summary-item-label">Net Profit</div>
                  <div className="rp-summary-item-val" style={{color: data.net_profit >= 0 ? "#8B5CF6" : "#EF4444"}}>
                    {data.net_profit >= 0 ? "+" : ""}${Number(data.net_profit).toLocaleString()}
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

export default Report;