import { useEffect, useMemo, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [formData, setFormData] = useState({
    room_number: "",
    type: "",
    price: "",
    status: "available",
  });

  const fetchRooms = async () => {
    try {
      const response = await api.get("/rooms");
      setRooms(response.data);
    } catch (error) {
      console.log("Error fetching rooms:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRooms(); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const resetForm = () => {
    setFormData({ room_number: "", type: "", price: "", status: "available" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, price: Number(formData.price) };
      if (editingId) {
        await api.put(`/rooms/${editingId}`, payload);
        alert("Room updated successfully");
      } else {
        await api.post("/rooms", payload);
        alert("Room added successfully");
      }
      resetForm();
      fetchRooms();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (room) => {
    setFormData({ room_number: room.room_number || "", type: room.type || "", price: room.price || "", status: room.status || "available" });
    setEditingId(room.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      await api.delete(`/rooms/${id}`);
      alert("Room deleted successfully");
      fetchRooms();
      if (editingId === id) resetForm();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const keyword = search.toLowerCase();
      const matchSearch = room.room_number?.toLowerCase().includes(keyword) || room.type?.toLowerCase().includes(keyword);
      const matchStatus = statusFilter === "all" ? true : room.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [rooms, search, statusFilter]);

  return (
    <Layout title="Rooms Management">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');
        .r-root { font-family:'Nunito',sans-serif; background:#F8F9FB; min-height:100%; padding:28px 32px; box-sizing:border-box; }

        .r-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:24px; flex-wrap:wrap; gap:12px; }
        .r-header-left h1 { font-size:24px; font-weight:800; color:#1A1D23; margin:0 0 3px; letter-spacing:-0.3px; }
        .r-header-left p { font-size:13px; color:#8A94A8; margin:0; font-weight:500; }
        .r-count { background:#FFF1EB; color:#FF6B35; font-size:13px; font-weight:700; padding:6px 14px; border-radius:20px; }

        .r-form-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); padding:24px 28px; margin-bottom:24px; animation:rFadeUp 0.35s ease both; }
        @keyframes rFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }

        .r-form-title { display:flex; align-items:center; gap:10px; margin-bottom:20px; }
        .r-form-title-icon { width:36px; height:36px; background:#FFF1EB; border-radius:10px; display:flex; align-items:center; justify-content:center; color:#FF6B35; flex-shrink:0; }
        .r-form-title h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }

        .r-form-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
        .r-field { display:flex; flex-direction:column; gap:6px; }
        .r-field label { font-size:12px; font-weight:700; color:#6B7280; text-transform:uppercase; letter-spacing:0.5px; }
        .r-field input, .r-field select {
          padding:11px 14px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px;
          font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#FAFBFC;
          outline:none; transition:border-color 0.15s,box-shadow 0.15s; appearance:auto;
        }
        .r-field input:focus, .r-field select:focus { border-color:#FF6B35; box-shadow:0 0 0 3px rgba(255,107,53,0.12); background:#fff; }
        .r-field input::placeholder { color:#B0B8CC; font-weight:500; }

        .r-form-actions { grid-column:span 2; display:flex; gap:10px; margin-top:4px; }
        .r-btn-submit { display:flex; align-items:center; gap:7px; padding:11px 22px; background:#FF6B35; color:#fff; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; box-shadow:0 4px 14px rgba(255,107,53,0.3); transition:background 0.15s,transform 0.15s; }
        .r-btn-submit:hover { background:#e85c26; transform:translateY(-1px); }
        .r-btn-cancel { display:flex; align-items:center; gap:7px; padding:11px 20px; background:#F3F4F8; color:#6B7280; border:none; border-radius:10px; font-size:14px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.15s; }
        .r-btn-cancel:hover { background:#E8ECF4; color:#1A1D23; }

        .r-toolbar { display:flex; align-items:center; gap:12px; margin-bottom:16px; flex-wrap:wrap; }
        .r-search-wrap { flex:1; min-width:200px; position:relative; }
        .r-search-wrap svg { position:absolute; left:12px; top:50%; transform:translateY(-50%); color:#B0B8CC; pointer-events:none; }
        .r-search-input { width:100%; padding:10px 14px 10px 38px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px; font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#fff; outline:none; transition:border-color 0.15s; }
        .r-search-input:focus { border-color:#FF6B35; }
        .r-search-input::placeholder { color:#B0B8CC; font-weight:500; }
        .r-filter-select { padding:10px 14px; border:1.5px solid #E8ECF4; border-radius:10px; font-size:14px; font-family:'Nunito',sans-serif; font-weight:600; color:#1A1D23; background:#fff; outline:none; cursor:pointer; transition:border-color 0.15s; }
        .r-filter-select:focus { border-color:#FF6B35; }

        .r-table-card { background:#fff; border-radius:18px; border:1px solid #F0F2F7; box-shadow:0 2px 10px rgba(0,0,0,0.04); overflow:hidden; animation:rFadeUp 0.4s ease 0.1s both; }
        .r-table-header { display:flex; align-items:center; justify-content:space-between; padding:18px 24px; border-bottom:1px solid #F0F2F7; }
        .r-table-header h2 { font-size:16px; font-weight:800; color:#1A1D23; margin:0; }
        .r-table-wrap { overflow-x:auto; }

        table.r-table { width:100%; border-collapse:collapse; font-family:'Nunito',sans-serif; }
        .r-table thead tr { background:#F8F9FB; }
        .r-table th { padding:12px 18px; font-size:11px; font-weight:800; color:#8A94A8; text-transform:uppercase; letter-spacing:0.6px; text-align:left; white-space:nowrap; border-bottom:1px solid #F0F2F7; }
        .r-table td { padding:14px 18px; font-size:14px; color:#374151; font-weight:600; border-bottom:1px solid #F8F9FB; vertical-align:middle; }
        .r-table tbody tr:last-child td { border-bottom:none; }
        .r-table tbody tr { transition:background 0.12s; }
        .r-table tbody tr:hover { background:#FFFAF8; }

        .r-id-badge { display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; background:#F0F2F7; color:#6B7280; border-radius:8px; font-size:12px; font-weight:800; }
        .r-room-chip { display:inline-flex; align-items:center; gap:6px; background:#F0F2F7; color:#1A1D23; border-radius:8px; padding:5px 10px; font-size:13px; font-weight:800; }

        .r-status-available { display:inline-flex; align-items:center; gap:5px; background:#EDFFF4; color:#16A34A; border-radius:20px; padding:5px 12px; font-size:12px; font-weight:700; }
        .r-status-occupied { display:inline-flex; align-items:center; gap:5px; background:#FFF1EB; color:#FF6B35; border-radius:20px; padding:5px 12px; font-size:12px; font-weight:700; }
        .r-status-dot { width:6px; height:6px; border-radius:50%; flex-shrink:0; }

        .r-actions { display:flex; gap:8px; }
        .r-btn-edit { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFFBEB; color:#F59E0B; border:1px solid #FDE68A; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .r-btn-edit:hover { background:#FEF3C7; transform:translateY(-1px); }
        .r-btn-delete { display:flex; align-items:center; gap:5px; padding:7px 14px; background:#FFF1F1; color:#EF4444; border:1px solid #FECACA; border-radius:8px; font-size:12px; font-weight:700; font-family:'Nunito',sans-serif; cursor:pointer; transition:background 0.12s,transform 0.12s; }
        .r-btn-delete:hover { background:#FEE2E2; transform:translateY(-1px); }

        .r-empty { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:52px 20px; color:#B0B8CC; gap:10px; }
        .r-empty p { font-size:14px; font-weight:600; margin:0; }
        .r-loading { display:flex; align-items:center; justify-content:center; padding:52px; gap:12px; }
        .r-spinner { width:28px; height:28px; border:3px solid #F0F2F7; border-top-color:#FF6B35; border-radius:50%; animation:rSpin 0.8s linear infinite; }
        @keyframes rSpin { to{transform:rotate(360deg)} }
        .r-loading p { font-size:14px; color:#8A94A8; font-weight:600; margin:0; }

        @media(max-width:700px){ .r-root{padding:16px;} .r-form-grid{grid-template-columns:1fr;} .r-form-actions{grid-column:span 1;} }
      `}</style>

      <div className="r-root">
        <div className="r-header">
          <div className="r-header-left">
            <h1>Rooms</h1>
            <p>Manage room inventory and availability</p>
          </div>
          <span className="r-count">{rooms.length} Room{rooms.length !== 1 ? "s" : ""}</span>
        </div>

        <div className="r-form-card">
          <div className="r-form-title">
            <div className="r-form-title-icon">
              {editingId ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg>
              )}
            </div>
            <h2>{editingId ? "Edit Room" : "Add New Room"}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="r-form-grid">
              <div className="r-field">
                <label>Room Number *</label>
                <input type="text" name="room_number" placeholder="e.g. 101" value={formData.room_number} onChange={handleChange} required />
              </div>
              <div className="r-field">
                <label>Room Type *</label>
                <input type="text" name="type" placeholder="Single, Double, VIP..." value={formData.type} onChange={handleChange} required />
              </div>
              <div className="r-field">
                <label>Price *</label>
                <input type="number" name="price" placeholder="e.g. 50" value={formData.price} onChange={handleChange} required />
              </div>
              <div className="r-field">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                </select>
              </div>
              <div className="r-form-actions">
                <button type="submit" className="r-btn-submit">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  {editingId ? "Update Room" : "Add Room"}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="r-btn-cancel">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Toolbar */}
        <div className="r-toolbar">
          <div className="r-search-wrap">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M21 21L15 15M17 11C17 14.3137 14.3137 17 11 17C7.68629 17 5 14.3137 5 11C5 7.68629 7.68629 5 11 5C14.3137 5 17 7.68629 17 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <input className="r-search-input" type="text" placeholder="Search by room number or type..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="r-filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="occupied">Occupied</option>
          </select>
        </div>

        <div className="r-table-card">
          <div className="r-table-header">
            <h2>Room List</h2>
            <span className="r-count">{filteredRooms.length} result{filteredRooms.length !== 1 ? "s" : ""}</span>
          </div>
          <div className="r-table-wrap">
            {loading ? (
              <div className="r-loading"><div className="r-spinner"/><p>Loading rooms...</p></div>
            ) : filteredRooms.length === 0 ? (
              <div className="r-empty">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M3 21V7L12 3L21 7V21M3 21H21M9 21V15H15V21M9 10H10M14 10H15M9 14H10M14 14H15" stroke="#B0B8CC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <p>No rooms found.</p>
              </div>
            ) : (
              <table className="r-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Room Number</th>
                    <th>Type</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRooms.map((room) => (
                    <tr key={room.id}>
                      <td><span className="r-id-badge">#{room.id}</span></td>
                      <td><span className="r-room-chip">🚪 {room.room_number}</span></td>
                      <td>{room.type}</td>
                      <td style={{fontWeight:800, color:"#1A1D23"}}>${room.price}</td>
                      <td>
                        {room.status === "available" ? (
                          <span className="r-status-available"><span className="r-status-dot" style={{background:"#16A34A"}}/>Available</span>
                        ) : (
                          <span className="r-status-occupied"><span className="r-status-dot" style={{background:"#FF6B35"}}/>Occupied</span>
                        )}
                      </td>
                      <td>
                        <div className="r-actions">
                          <button className="r-btn-edit" onClick={() => handleEdit(room)}>
                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            Edit
                          </button>
                          <button className="r-btn-delete" onClick={() => handleDelete(room.id)}>
                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Rooms;