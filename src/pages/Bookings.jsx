import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [guests, setGuests] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    guest_id: "", room_id: "", check_in: "", check_out: "", total_price: "", status: "booked",
  });

  const fetchAllData = async () => {
    try {
      const [bookingRes, guestRes, roomRes] = await Promise.all([
        api.get("/bookings"), api.get("/guests"), api.get("/rooms"),
      ]);
      setBookings(bookingRes.data);
      setGuests(guestRes.data);
      setRooms(roomRes.data);
    } catch (error) {
      console.log("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAllData(); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const resetForm = () => {
    setFormData({ guest_id: "", room_id: "", check_in: "", check_out: "", total_price: "", status: "booked" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, guest_id: Number(formData.guest_id), room_id: Number(formData.room_id), total_price: Number(formData.total_price) };
      if (editingId) {
        await api.put(`/bookings/${editingId}`, payload);
        alert("Booking updated successfully");
      } else {
        await api.post("/bookings", payload);
        alert("Booking added successfully");
      }
      resetForm();
      fetchAllData();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (booking) => {
    setFormData({ guest_id: booking.guest_id || "", room_id: booking.room_id || "", check_in: booking.check_in || "", check_out: booking.check_out || "", total_price: booking.total_price || "", status: booking.status || "booked" });
    setEditingId(booking.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await api.delete(`/bookings/${id}`);
      alert("Booking deleted successfully");
      fetchAllData();
      if (editingId === id) resetForm();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const filteredBookings = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return bookings;
    return bookings.filter((b) => {
      return (
        (b.guest?.full_name || "").toLowerCase().includes(keyword) ||
        String(b.room?.room_number || "").toLowerCase().includes(keyword) ||
        (b.status || "").toLowerCase().includes(keyword) ||
        (b.check_in || "").toLowerCase().includes(keyword) ||
        (b.check_out || "").toLowerCase().includes(keyword)
      );
    });
  }, [bookings, search]);

  const selectableRooms = useMemo(() => {
    if (!editingId) return rooms.filter((r) => r.status === "available");
    return rooms.filter((r) => r.status === "available" || String(r.id) === String(formData.room_id));
  }, [rooms, editingId, formData.room_id]);

  const statusStyle = (status) => {
    const map = {
      booked: { bg: "#FFFBEB", color: "#F59E0B", dot: "#F59E0B" },
      checked_in: { bg: "#EFF6FF", color: "#3B82F6", dot: "#3B82F6" },
      checked_out: { bg: "#EDFFF4", color: "#16A34A", dot: "#16A34A" },
      cancelled: { bg: "#FFF1F1", color: "#EF4444", dot: "#EF4444" },
    };
    return map[status] || { bg: "#F0F2F7", color: "#6B7280", dot: "#6B7280" };
  };

  return (
    <Layout title="Bookings Management">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
        .b-root { font-family:'Nunito',sans-serif; background:#F8F9FB; min-height:100%; padding:28px 32px; box-sizing:border-box; }

        .b-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; flex-wrap:wrap; gap:12px; }
        .b-header-left h1 { font-size:24px; font-weight:800; color:#1A1D23; margin:0 0 3px; letter-spacing:-0.3px; }
        .b-header-left p { font-size:13px; color:#8A94A8; margin:0; font-weight:500; }
        .b-count { background:#FFF1EB; color:#FF6B35; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }

        .b-form-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:24px 28px; margin-bottom:24px; animation:bFadeUp 0.35s ease both; }
        @keyframes bFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        .b-form-title { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
        .b-form-title-icon { width:36px; height:36px; background:#FFF1EB; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#FF6B35; flex-shrink:0; }
        .b-form-title h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }

        .b-form-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
        .b-field { display:flex; flex-direction:column; gap:6px; }
        .b-field label { font-size:12px; font-weight:700; color:#6B7280; text-transform:uppercase; letter-spacing:0.5px; }
        .b-field input, .b-field select {
          padding:11px 14px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px;
          font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#FAFBFC;
          outline:none; transition:border-color 0.15s,box-shadow 0.15s; appearance:auto;
        }
        .b-field input:focus, .b-field select:focus { border-color:#FF6B35; box-shadow:0 0 0 3px rgba(255,107,53,0.12); background:#fff; }
        .b-field input::placeholder { color:#B0B8CC; font-weight:500; }

        .b-form-actions { grid-column:span 2; display:flex; gap:10px; margin-top:4px; }
        .b-btn-submit { display:flex; align-items:center; gap:7px; padding:11px 22px; background:#FF6B35; color:#fff; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; box-shadow:0 4px 14px rgba(255,107,53,0.3); transition:background 0.15s,transform 0.15s; }
        .b-btn-submit:hover { background:#e85c26; transform:translateY(-1px); }
        .b-btn-cancel { display:flex; align-items:center; gap:7px; padding:11px 20px; background:#F3F4F8; color:#6B7280; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; }
        .b-btn-cancel:hover { background:#E8ECF4; color:#1A1D23; }

        .b-note { display:flex; align-items:center; gap:10px; background:#FFFBEB; border:1px solid #FDE68A; border-radius:12px; padding:12px 16px; margin-bottom:16px; color:#92400E; font-size:13px; font-weight:600; }

        .b-toolbar { display:flex; align-items:center; gap:12px; margin-bottom:16px; flex-wrap:wrap; }
        .b-search-wrap { flex:1; min-width:200px; position:relative; }
        .b-search-wrap svg { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#B0B8CC; pointer-events:none; }
        .b-search-input { width:100%; padding:10px 14px 10px 38px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px; font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#fff; outline:none; transition:border-color 0.15s; }
        .b-search-input:focus { border-color:#FF6B35; }
        .b-search-input::placeholder { color:#B0B8CC; font-weight:500; }

        .b-table-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); overflow:hidden; animation:bFadeUp 0.4s ease 0.1s both; }
        .b-table-header { display:flex; align-items:center; justify-content:space-between; padding:18px 24px; border-bottom:1px solid #F0F2F7; }
        .b-table-header h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }
        .b-table-wrap { overflow-x:auto; }

        table.b-table { width:100%; border-collapse:collapse; font-family:'Nunito',sans-serif; }
        .b-table thead tr { background:#F8F9FB; }
        .b-table th { padding:12px 18px; font-size:11px; font-weight:800; color:#8A94A8; text-transform:uppercase; letter-spacing:0.6px; text-align:left; white-space:nowrap; border-bottom:1px solid #F0F2F7; }
        .b-table td { padding:13px 18px; font-size:14px; color:#374151; font-weight:600; border-bottom:1px solid #F8F9FB; vertical-align:middle; }
        .b-table tbody tr:last-child td { border-bottom:none; }
        .b-table tbody tr { transition:background 0.12s; }
        .b-table tbody tr:hover { background:#FFFAF8; }

        .b-id-badge { display:inline-flex; align-items:center; justify-content:center; min-width:28px; height:28px; padding:0 6px; background:#F0F2F7; color:#6B7280; border-radius:8px; font-size:12px; font-weight:800; }
        .b-guest-cell { display:flex; align-items:center; gap:8px; }
        .b-avatar { width:30px; height:30px; background:linear-gradient(135deg,#FF6B35,#FF8C42); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; color:#fff; flex-shrink:0; }
        .b-status-badge { display:inline-flex; align-items:center; gap:5px; border-radius:20px; padding:5px 12px; font-size:12px; font-weight:700; }
        .b-status-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }
        .b-date { font-size:13px; color:#6B7280; white-space:nowrap; }
        .b-price { font-weight:800; color:#1A1D23; }

        .b-actions { display:flex; gap:8px; }
        .b-btn-edit { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFFBEB; color:#F59E0B; border:1px solid #FDE68A; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .b-btn-edit:hover { background:#FEF3C7; transform:translateY(-1px); }
        .b-btn-delete { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFF1F1; color:#EF4444; border:1px solid #FECACA; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .b-btn-delete:hover { background:#FEE2E2; transform:translateY(-1px); }

        .b-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:52px 20px; color:#B0B8CC; gap:10px; }
        .b-empty p { font-size:14px; font-weight:600; margin:0; }
        .b-loading { display:flex; align-items:center; justify-content:center; padding:52px; gap:12px; }
        .b-spinner { width:28px; height:28px; border:3px solid #F0F2F7; border-top-color:#FF6B35; border-radius:50%; animation:bSpin 0.8s linear infinite; }
        @keyframes bSpin { to{transform:rotate(360deg)} }
        .b-loading p { font-size:14px; color:#8A94A8; font-weight:600; margin:0; }

        @media(max-width:700px){ .b-root{padding:16px;} .b-form-grid{grid-template-columns:1fr;} .b-form-actions{grid-column:span 1;} }
      `}</style>

      <div className="b-root">
        <div className="b-header">
          <div className="b-header-left">
            <h1>Bookings</h1>
            <p>Manage all hotel reservations</p>
          </div>
          <span className="b-count">{bookings.length} Booking{bookings.length !== 1 ? "s" : ""}</span>
        </div>

        <div className="b-form-card">
          <div className="b-form-title">
            <div className="b-form-title-icon">
              {editingId ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
              )}
            </div>
            <h2>{editingId ? "Edit Booking" : "Add New Booking"}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="b-form-grid">
              <div className="b-field">
                <label>Guest *</label>
                <select name="guest_id" value={formData.guest_id} onChange={handleChange} required>
                  <option value="">Select Guest</option>
                  {guests.map((g) => <option key={g.id} value={g.id}>{g.full_name}</option>)}
                </select>
              </div>
              <div className="b-field">
                <label>Room *</label>
                <select name="room_id" value={formData.room_id} onChange={handleChange} required>
                  <option value="">Select Room</option>
                  {selectableRooms.map((r) => <option key={r.id} value={r.id}>Room {r.room_number} - {r.type} ({r.status})</option>)}
                </select>
              </div>
              <div className="b-field">
                <label>Check In *</label>
                <input type="date" name="check_in" value={formData.check_in} onChange={handleChange} required />
              </div>
              <div className="b-field">
                <label>Check Out *</label>
                <input type="date" name="check_out" value={formData.check_out} onChange={handleChange} required />
              </div>
              <div className="b-field">
                <label>Total Price *</label>
                <input type="number" name="total_price" placeholder="e.g. 150" value={formData.total_price} onChange={handleChange} required />
              </div>
              <div className="b-field">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="booked">Booked</option>
                  <option value="checked_in">Checked In</option>
                  <option value="checked_out">Checked Out</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="b-form-actions">
                <button type="submit" className="b-btn-submit">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {editingId ? "Update Booking" : "Add Booking"}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="b-btn-cancel">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {!editingId && selectableRooms.length === 0 && (
          <div className="b-note">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 9V12M12 15H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/></svg>
            No available rooms right now. Please add a new room or check out an occupied booking first.
          </div>
        )}

        <div className="b-toolbar">
          <div className="b-search-wrap">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 21L15 15M17 11C17 14.3137 14.3137 17 11 17C7.68629 17 5 14.3137 5 11C5 7.68629 7.68629 5 11 5C14.3137 5 17 7.68629 17 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="b-search-input" type="text" placeholder="Search by guest, room, status, date..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="b-table-card">
          <div className="b-table-header">
            <h2>Booking List</h2>
            <span className="b-count">{filteredBookings.length} result{filteredBookings.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="b-table-wrap">
            {loading ? (
              <div className="b-loading"><div className="b-spinner"/><p>Loading bookings...</p></div>
            ) : filteredBookings.length === 0 ? (
              <div className="b-empty">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M8 7V3M16 7V3M7 11H17M5 21H19C20.1046 21 21 20.1046 21 19V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V19C3 20.1046 3.89543 21 5 21Z" stroke="#B0B8CC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <p>No bookings found.</p>
              </div>
            ) : (
              <table className="b-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Guest</th>
                    <th>Room</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => {
                    const s = statusStyle(booking.status);
                    return (
                      <tr key={booking.id}>
                        <td><span className="b-id-badge">#{booking.id}</span></td>
                        <td>
                          <div className="b-guest-cell">
                            <div className="b-avatar">{(booking.guest?.full_name || "?").charAt(0).toUpperCase()}</div>
                            {booking.guest?.full_name}
                          </div>
                        </td>
                        <td><span style={{fontWeight:700}}>🚪 {booking.room?.room_number}</span></td>
                        <td><span className="b-date">{booking.check_in}</span></td>
                        <td><span className="b-date">{booking.check_out}</span></td>
                        <td><span className="b-price">${booking.total_price}</span></td>
                        <td>
                          <span className="b-status-badge" style={{background:s.bg, color:s.color}}>
                            <span className="b-status-dot" style={{background:s.dot}}/>
                            {booking.status.replace("_"," ")}
                          </span>
                        </td>
                        <td>
                          <div className="b-actions">
                            <button className="b-btn-edit" onClick={() => handleEdit(booking)}>
                              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                              Edit
                            </button>
                            <button className="b-btn-delete" onClick={() => handleDelete(booking.id)}>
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

export default Bookings;