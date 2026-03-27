import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Payments() {
  const [payments, setPayments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    booking_id: "", amount: "", payment_method: "cash", payment_date: "",
  });

  const fetchAllData = async () => {
    try {
      const [paymentRes, bookingRes] = await Promise.all([api.get("/payments"), api.get("/bookings")]);
      setPayments(paymentRes.data);
      setBookings(bookingRes.data);
    } catch (error) {
      console.log("Error fetching payments:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAllData(); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const resetForm = () => {
    setFormData({ booking_id: "", amount: "", payment_method: "cash", payment_date: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, booking_id: Number(formData.booking_id), amount: Number(formData.amount) };
      if (editingId) {
        await api.put(`/payments/${editingId}`, payload);
        alert("Payment updated successfully");
      } else {
        await api.post("/payments", payload);
        alert("Payment added successfully");
      }
      resetForm();
      fetchAllData();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (payment) => {
    setFormData({ booking_id: payment.booking_id || "", amount: payment.amount || "", payment_method: payment.payment_method || "cash", payment_date: payment.payment_date || "" });
    setEditingId(payment.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;
    try {
      await api.delete(`/payments/${id}`);
      alert("Payment deleted successfully");
      fetchAllData();
      if (editingId === id) resetForm();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const filteredPayments = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return payments;
    return payments.filter((p) => (
      String(p.booking_id || "").toLowerCase().includes(keyword) ||
      String(p.payment_method || "").toLowerCase().includes(keyword) ||
      String(p.amount || "").toLowerCase().includes(keyword) ||
      String(p.payment_date || "").toLowerCase().includes(keyword) ||
      String(p.booking?.guest?.full_name || "").toLowerCase().includes(keyword) ||
      String(p.booking?.room?.room_number || "").toLowerCase().includes(keyword)
    ));
  }, [payments, search]);

  const methodStyle = (method) => {
    const map = {
      cash: { bg:"#EDFFF4", color:"#16A34A" },
      card: { bg:"#EFF6FF", color:"#3B82F6" },
      aba:  { bg:"#F3EEFF", color:"#8B5CF6" },
      wing: { bg:"#FFFBEB", color:"#F59E0B" },
    };
    return map[method] || { bg:"#F0F2F7", color:"#6B7280" };
  };

  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <Layout title="Payments Management">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
        .p-root { font-family:'Nunito',sans-serif; background:#F8F9FB; min-height:100%; padding:28px 32px; box-sizing:border-box; }

        .p-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; flex-wrap:wrap; gap:12px; }
        .p-header-left h1 { font-size:24px; font-weight:800; color:#1A1D23; margin:0 0 3px; letter-spacing:-0.3px; }
        .p-header-left p { font-size:13px; color:#8A94A8; margin:0; font-weight:500; }
        .p-header-right { display:flex; align-items:center; gap:10px; }
        .p-count { background:#FFF1EB; color:#FF6B35; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }
        .p-revenue-chip { background:#F3EEFF; color:#8B5CF6; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }

        .p-form-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:24px 28px; margin-bottom:24px; animation:pFadeUp 0.35s ease both; }
        @keyframes pFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        .p-form-title { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
        .p-form-title-icon { width:36px; height:36px; background:#FFF1EB; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#FF6B35; flex-shrink:0; }
        .p-form-title h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }

        .p-form-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
        .p-field { display:flex; flex-direction:column; gap:6px; }
        .p-field label { font-size:12px; font-weight:700; color:#6B7280; text-transform:uppercase; letter-spacing:0.5px; }
        .p-field input, .p-field select {
          padding:11px 14px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px;
          font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#FAFBFC;
          outline:none; transition:border-color 0.15s,box-shadow 0.15s; appearance:auto;
        }
        .p-field input:focus, .p-field select:focus { border-color:#FF6B35; box-shadow:0 0 0 3px rgba(255,107,53,0.12); background:#fff; }
        .p-field input::placeholder { color:#B0B8CC; font-weight:500; }

        .p-form-actions { grid-column:span 2; display:flex; gap:10px; margin-top:4px; }
        .p-btn-submit { display:flex; align-items:center; gap:7px; padding:11px 22px; background:#FF6B35; color:#fff; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; box-shadow:0 4px 14px rgba(255,107,53,0.3); transition:background 0.15s,transform 0.15s; }
        .p-btn-submit:hover { background:#e85c26; transform:translateY(-1px); }
        .p-btn-cancel { display:flex; align-items:center; gap:7px; padding:11px 20px; background:#F3F4F8; color:#6B7280; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; }
        .p-btn-cancel:hover { background:#E8ECF4; color:#1A1D23; }

        .p-toolbar { display:flex; align-items:center; gap:12px; margin-bottom:16px; }
        .p-search-wrap { flex:1; position:relative; }
        .p-search-wrap svg { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#B0B8CC; pointer-events:none; }
        .p-search-input { width:100%; padding:10px 14px 10px 38px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px; font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#fff; outline:none; transition:border-color 0.15s; }
        .p-search-input:focus { border-color:#FF6B35; }
        .p-search-input::placeholder { color:#B0B8CC; font-weight:500; }

        .p-table-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); overflow:hidden; animation:pFadeUp 0.4s ease 0.1s both; }
        .p-table-header { display:flex; align-items:center; justify-content:space-between; padding:18px 24px; border-bottom:1px solid #F0F2F7; }
        .p-table-header h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }
        .p-table-wrap { overflow-x:auto; }

        table.p-table { width:100%; border-collapse:collapse; font-family:'Nunito',sans-serif; }
        .p-table thead tr { background:#F8F9FB; }
        .p-table th { padding:12px 18px; font-size:11px; font-weight:800; color:#8A94A8; text-transform:uppercase; letter-spacing:0.6px; text-align:left; white-space:nowrap; border-bottom:1px solid #F0F2F7; }
        .p-table td { padding:13px 18px; font-size:14px; color:#374151; font-weight:600; border-bottom:1px solid #F8F9FB; vertical-align:middle; }
        .p-table tbody tr:last-child td { border-bottom:none; }
        .p-table tbody tr { transition:background 0.12s; }
        .p-table tbody tr:hover { background:#FFFAF8; }

        .p-id-badge { display:inline-flex; align-items:center; justify-content:center; min-width:28px; height:28px; padding:0 6px; background:#F0F2F7; color:#6B7280; border-radius:8px; font-size:12px; font-weight:800; }
        .p-booking-ref { display:inline-flex; align-items:center; gap:5px; background:#EFF6FF; color:#3B82F6; border-radius:8px; padding:4px 10px; font-size:12px; font-weight:700; }
        .p-guest-cell { display:flex; align-items:center; gap:8px; }
        .p-avatar { width:30px; height:30px; background:linear-gradient(135deg,#8B5CF6,#A78BFA); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; color:#fff; flex-shrink:0; }
        .p-amount { font-weight:800; color:#16A34A; font-size:15px; }
        .p-method-badge { display:inline-flex; align-items:center; border-radius:20px; padding:5px 12px; font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.5px; }
        .p-date { font-size:13px; color:#6B7280; white-space:nowrap; }

        .p-actions { display:flex; gap:8px; }
        .p-btn-edit { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFFBEB; color:#F59E0B; border:1px solid #FDE68A; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .p-btn-edit:hover { background:#FEF3C7; transform:translateY(-1px); }
        .p-btn-delete { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFF1F1; color:#EF4444; border:1px solid #FECACA; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .p-btn-delete:hover { background:#FEE2E2; transform:translateY(-1px); }

        .p-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:52px 20px; color:#B0B8CC; gap:10px; }
        .p-empty p { font-size:14px; font-weight:600; margin:0; }
        .p-loading { display:flex; align-items:center; justify-content:center; padding:52px; gap:12px; }
        .p-spinner { width:28px; height:28px; border:3px solid #F0F2F7; border-top-color:#FF6B35; border-radius:50%; animation:pSpin 0.8s linear infinite; }
        @keyframes pSpin { to{transform:rotate(360deg)} }
        .p-loading p { font-size:14px; color:#8A94A8; font-weight:600; margin:0; }

        @media(max-width:700px){ .p-root{padding:16px;} .p-form-grid{grid-template-columns:1fr;} .p-form-actions{grid-column:span 1;} }
      `}</style>

      <div className="p-root">
        <div className="p-header">
          <div className="p-header-left">
            <h1>Payments</h1>
            <p>Track all payment transactions</p>
          </div>
          <div className="p-header-right">
            <span className="p-revenue-chip">💰 Total: ${totalRevenue.toLocaleString()}</span>
            <span className="p-count">{payments.length} Payment{payments.length !== 1 ? "s" : ""}</span>
          </div>
        </div>

        <div className="p-form-card">
          <div className="p-form-title">
            <div className="p-form-title-icon">
              {editingId ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
              )}
            </div>
            <h2>{editingId ? "Edit Payment" : "Add New Payment"}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="p-form-grid">
              <div className="p-field">
                <label>Booking *</label>
                <select name="booking_id" value={formData.booking_id} onChange={handleChange} required>
                  <option value="">Select Booking</option>
                  {bookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      Booking #{b.id} — {b.guest?.full_name} — Room {b.room?.room_number}
                    </option>
                  ))}
                </select>
              </div>
              <div className="p-field">
                <label>Amount *</label>
                <input type="number" name="amount" placeholder="e.g. 120" value={formData.amount} onChange={handleChange} required />
              </div>
              <div className="p-field">
                <label>Payment Method</label>
                <select name="payment_method" value={formData.payment_method} onChange={handleChange}>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="aba">ABA</option>
                  <option value="wing">Wing</option>
                </select>
              </div>
              <div className="p-field">
                <label>Payment Date *</label>
                <input type="date" name="payment_date" value={formData.payment_date} onChange={handleChange} required />
              </div>
              <div className="p-form-actions">
                <button type="submit" className="p-btn-submit">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {editingId ? "Update Payment" : "Add Payment"}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="p-btn-cancel">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        <div className="p-toolbar">
          <div className="p-search-wrap">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 21L15 15M17 11C17 14.3137 14.3137 17 11 17C7.68629 17 5 14.3137 5 11C5 7.68629 7.68629 5 11 5C14.3137 5 17 7.68629 17 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="p-search-input" type="text" placeholder="Search by booking, guest, room, amount, method..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="p-table-card">
          <div className="p-table-header">
            <h2>Payment List</h2>
            <span className="p-count">{filteredPayments.length} result{filteredPayments.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="p-table-wrap">
            {loading ? (
              <div className="p-loading"><div className="p-spinner"/><p>Loading payments...</p></div>
            ) : filteredPayments.length === 0 ? (
              <div className="p-empty">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M3 10H21M7 15H8M12 15H13M6 19H18C19.6569 19 21 17.6569 21 16V8C21 6.34315 19.6569 5 18 5H6C4.34315 5 3 6.34315 3 8V16C3 17.6569 4.34315 19 6 19Z" stroke="#B0B8CC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <p>No payments found.</p>
              </div>
            ) : (
              <table className="p-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Booking</th>
                    <th>Guest</th>
                    <th>Room</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => {
                    const ms = methodStyle(payment.payment_method);
                    return (
                      <tr key={payment.id}>
                        <td><span className="p-id-badge">#{payment.id}</span></td>
                        <td><span className="p-booking-ref">📋 #{payment.booking_id}</span></td>
                        <td>
                          <div className="p-guest-cell">
                            <div className="p-avatar">{(payment.booking?.guest?.full_name || "?").charAt(0).toUpperCase()}</div>
                            {payment.booking?.guest?.full_name || "—"}
                          </div>
                        </td>
                        <td><span style={{fontWeight:700}}>🚪 {payment.booking?.room?.room_number || "—"}</span></td>
                        <td><span className="p-amount">${payment.amount}</span></td>
                        <td>
                          <span className="p-method-badge" style={{background:ms.bg, color:ms.color}}>
                            {payment.payment_method}
                          </span>
                        </td>
                        <td><span className="p-date">{payment.payment_date}</span></td>
                        <td>
                          <div className="p-actions">
                            <button className="p-btn-edit" onClick={() => handleEdit(payment)}>
                              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Edit
                            </button>
                            <button className="p-btn-delete" onClick={() => handleDelete(payment.id)}>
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

export default Payments;