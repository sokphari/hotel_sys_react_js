import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "", category: "", amount: "", expense_date: "", note: "",
  });

  const fetchExpenses = async () => {
    const res = await api.get("/expenses");
    setExpenses(res.data);
  };

  useEffect(() => { fetchExpenses(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/expenses/${editingId}`, formData);
      alert("Updated");
    } else {
      await api.post("/expenses", formData);
      alert("Created");
    }
    setEditingId(null);
    setFormData({ title: "", category: "", amount: "", expense_date: "", note: "" });
    fetchExpenses();
  };

  const handleEdit = (e) => { setFormData(e); setEditingId(e.id); };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete?")) return;
    await api.delete(`/expenses/${id}`);
    fetchExpenses();
  };

  const filtered = useMemo(() => {
    return expenses.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()));
  }, [expenses, search]);

  const totalAmount = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const categoryColor = (cat) => {
    const map = {
      utilities:   { bg:"#EFF6FF", color:"#3B82F6" },
      maintenance: { bg:"#FFFBEB", color:"#F59E0B" },
      salary:      { bg:"#F3EEFF", color:"#8B5CF6" },
      supplies:    { bg:"#EDFFF4", color:"#16A34A" },
      food:        { bg:"#FFF1EB", color:"#FF6B35" },
    };
    const key = (cat || "").toLowerCase();
    return map[key] || { bg:"#F0F2F7", color:"#6B7280" };
  };

  return (
    <Layout title="Expenses">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
        .ex-root { font-family:'Nunito',sans-serif; background:#F8F9FB; min-height:100%; padding:28px 32px; box-sizing:border-box; }

        .ex-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; flex-wrap:wrap; gap:12px; }
        .ex-header-left h1 { font-size:24px; font-weight:800; color:#1A1D23; margin:0 0 3px; letter-spacing:-0.3px; }
        .ex-header-left p { font-size:13px; color:#8A94A8; margin:0; font-weight:500; }
        .ex-header-right { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
        .ex-count { background:#FFF1EB; color:#FF6B35; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }
        .ex-total { background:#FFF1F1; color:#EF4444; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }

        .ex-form-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:24px 28px; margin-bottom:24px; animation:exFade 0.35s ease both; }
        @keyframes exFade { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        .ex-form-title { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
        .ex-form-title-icon { width:36px; height:36px; background:#FFF1EB; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#FF6B35; flex-shrink:0; }
        .ex-form-title h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }

        .ex-form-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
        .ex-field { display:flex; flex-direction:column; gap:6px; }
        .ex-field.span2 { grid-column:span 2; }
        .ex-field label { font-size:12px; font-weight:700; color:#6B7280; text-transform:uppercase; letter-spacing:0.5px; }
        .ex-field input {
          padding:11px 14px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px;
          font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#FAFBFC;
          outline:none; transition:border-color 0.15s,box-shadow 0.15s;
        }
        .ex-field input:focus { border-color:#FF6B35; box-shadow:0 0 0 3px rgba(255,107,53,0.12); background:#fff; }
        .ex-field input::placeholder { color:#B0B8CC; font-weight:500; }

        .ex-form-actions { grid-column:span 2; display:flex; gap:10px; margin-top:4px; }
        .ex-btn-submit { display:flex; align-items:center; gap:7px; padding:11px 22px; background:#FF6B35; color:#fff; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; box-shadow:0 4px 14px rgba(255,107,53,0.3); transition:background 0.15s,transform 0.15s; }
        .ex-btn-submit:hover { background:#e85c26; transform:translateY(-1px); }
        .ex-btn-cancel { display:flex; align-items:center; gap:7px; padding:11px 20px; background:#F3F4F8; color:#6B7280; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; }
        .ex-btn-cancel:hover { background:#E8ECF4; color:#1A1D23; }

        .ex-toolbar { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
        .ex-search-wrap { flex:1; position:relative; }
        .ex-search-wrap svg { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#B0B8CC; pointer-events:none; }
        .ex-search-input { width:100%; padding:10px 14px 10px 38px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px; font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#fff; outline:none; transition:border-color 0.15s; }
        .ex-search-input:focus { border-color:#FF6B35; }
        .ex-search-input::placeholder { color:#B0B8CC; font-weight:500; }

        .ex-table-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); overflow:hidden; animation:exFade 0.4s ease 0.1s both; }
        .ex-table-header { display:flex; align-items:center; justify-content:space-between; padding:18px 24px; border-bottom:1px solid #F0F2F7; }
        .ex-table-header h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }
        .ex-table-wrap { overflow-x:auto; }

        table.ex-table { width:100%; border-collapse:collapse; font-family:'Nunito',sans-serif; }
        .ex-table thead tr { background:#F8F9FB; }
        .ex-table th { padding:12px 18px; font-size:11px; font-weight:800; color:#8A94A8; text-transform:uppercase; letter-spacing:0.6px; text-align:left; white-space:nowrap; border-bottom:1px solid #F0F2F7; }
        .ex-table td { padding:13px 18px; font-size:14px; color:#374151; font-weight:600; border-bottom:1px solid #F8F9FB; vertical-align:middle; }
        .ex-table tbody tr:last-child td { border-bottom:none; }
        .ex-table tbody tr { transition:background 0.12s; }
        .ex-table tbody tr:hover { background:#FFFAF8; }

        .ex-id-badge { display:inline-flex; align-items:center; justify-content:center; min-width:28px; height:28px; padding:0 6px; background:#F0F2F7; color:#6B7280; border-radius:8px; font-size:12px; font-weight:800; }
        .ex-title-cell { display:flex; align-items:center; gap:9px; }
        .ex-title-icon { width:32px; height:32px; background:#FFF1EB; border-radius:9px; display:flex; align-items:center; justify-content:center; font-size:15px; flex-shrink:0; }
        .ex-title-text { font-size:14px; font-weight:700; color:#1A1D23; }
        .ex-cat-badge { display:inline-flex; align-items:center; border-radius:20px; padding:4px 12px; font-size:12px; font-weight:700; text-transform:capitalize; }
        .ex-amount { font-weight:800; color:#EF4444; font-size:15px; }
        .ex-note { font-size:12px; color:#8A94A8; max-width:160px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .ex-date { font-size:13px; color:#6B7280; white-space:nowrap; }

        .ex-actions { display:flex; gap:8px; }
        .ex-btn-edit { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFFBEB; color:#F59E0B; border:1px solid #FDE68A; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .ex-btn-edit:hover { background:#FEF3C7; transform:translateY(-1px); }
        .ex-btn-delete { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFF1F1; color:#EF4444; border:1px solid #FECACA; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .ex-btn-delete:hover { background:#FEE2E2; transform:translateY(-1px); }

        .ex-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:52px 20px; color:#B0B8CC; gap:10px; }
        .ex-empty p { font-size:14px; font-weight:600; margin:0; }

        @media(max-width:700px){ .ex-root{padding:16px;} .ex-form-grid{grid-template-columns:1fr;} .ex-form-actions,.ex-field.span2{grid-column:span 1;} }
      `}</style>

      <div className="ex-root">
        <div className="ex-header">
          <div className="ex-header-left">
            <h1>Expenses</h1>
            <p>Track and manage all hotel expenses</p>
          </div>
          <div className="ex-header-right">
            <span className="ex-total">💸 Total: ${totalAmount.toLocaleString()}</span>
            <span className="ex-count">{expenses.length} Record{expenses.length !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <div className="ex-form-card">
          <div className="ex-form-title">
            <div className="ex-form-title-icon">
              {editingId ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
              )}
            </div>
            <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="ex-form-grid">
              <div className="ex-field">
                <label>Title *</label>
                <input placeholder="e.g. Electricity Bill" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="ex-field">
                <label>Category</label>
                <input placeholder="e.g. Utilities, Salary..." value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} />
              </div>
              <div className="ex-field">
                <label>Amount *</label>
                <input type="number" placeholder="e.g. 250" value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} required />
              </div>
              <div className="ex-field">
                <label>Expense Date *</label>
                <input type="date" value={formData.expense_date} onChange={(e) => setFormData({...formData, expense_date: e.target.value})} required />
              </div>
              <div className="ex-field span2">
                <label>Note</label>
                <input placeholder="Optional note..." value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})} />
              </div>
              <div className="ex-form-actions">
                <button type="submit" className="ex-btn-submit">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {editingId ? "Update Expense" : "Add Expense"}
                </button>
                {editingId && (
                  <button type="button" className="ex-btn-cancel" onClick={() => { setEditingId(null); setFormData({ title:"", category:"", amount:"", expense_date:"", note:"" }); }}>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        <div className="ex-toolbar">
          <div className="ex-search-wrap">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 21L15 15M17 11C17 14.3137 14.3137 17 11 17C7.68629 17 5 14.3137 5 11C5 7.68629 7.68629 5 11 5C14.3137 5 17 7.68629 17 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="ex-search-input" type="text" placeholder="Search by title..." onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="ex-table-card">
          <div className="ex-table-header">
            <h2>Expense List</h2>
            <span className="ex-count">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="ex-table-wrap">
            {filtered.length === 0 ? (
              <div className="ex-empty">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M12 2V22M17 5H9.5C8.57 5 7.68 5.37 7.03 6.03C6.37 6.68 6 7.57 6 8.5C6 9.43 6.37 10.32 7.03 10.97C7.68 11.63 8.57 12 9.5 12H14.5C15.43 12 16.32 12.37 16.97 13.03C17.63 13.68 18 14.57 18 15.5C18 16.43 17.63 17.32 16.97 17.97C16.32 18.63 15.43 19 14.5 19H6" stroke="#B0B8CC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <p>No expenses found. Add your first expense above.</p>
              </div>
            ) : (
              <table className="ex-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Note</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => {
                    const cs = categoryColor(e.category);
                    return (
                      <tr key={e.id}>
                        <td><span className="ex-id-badge">#{e.id}</span></td>
                        <td>
                          <div className="ex-title-cell">
                            <div className="ex-title-icon">💸</div>
                            <span className="ex-title-text">{e.title}</span>
                          </div>
                        </td>
                        <td>
                          {e.category ? (
                            <span className="ex-cat-badge" style={{background:cs.bg, color:cs.color}}>{e.category}</span>
                          ) : <span style={{color:"#B0B8CC"}}>—</span>}
                        </td>
                        <td><span className="ex-amount">${e.amount}</span></td>
                        <td><span className="ex-date">{e.expense_date}</span></td>
                        <td><span className="ex-note">{e.note || "—"}</span></td>
                        <td>
                          <div className="ex-actions">
                            <button className="ex-btn-edit" onClick={() => handleEdit(e)}>
                              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Edit
                            </button>
                            <button className="ex-btn-delete" onClick={() => handleDelete(e.id)}>
                              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Expenses;