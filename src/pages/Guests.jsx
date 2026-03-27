import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import api from "../api/axios";

function Guests() {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    address: "",
  });

  const fetchGuests = async () => {
    try {
      const response = await api.get("/guests");
      setGuests(response.data);
    } catch (error) {
      console.log("Error fetching guests:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({ full_name: "", phone: "", email: "", address: "" });
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/guests/${editingId}`, formData);
        alert("Guest updated successfully");
      } else {
        await api.post("/guests", formData);
        alert("Guest added successfully");
      }
      resetForm();
      fetchGuests();
    } catch (error) {
      console.log("Submit error:", error);
      alert("Something went wrong");
    }
  };

  const handleEdit = (guest) => {
    setFormData({
      full_name: guest.full_name || "",
      phone: guest.phone || "",
      email: guest.email || "",
      address: guest.address || "",
    });
    setEditingId(guest.id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this guest?");
    if (!confirmDelete) return;
    try {
      await api.delete(`/guests/${id}`);
      alert("Guest deleted successfully");
      fetchGuests();
      if (editingId === id) resetForm();
    } catch (error) {
      console.log("Delete error:", error);
      alert("Delete failed");
    }
  };

  return (
    <Layout title="Guests Management">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');

        .g-root {
          font-family: 'Nunito', sans-serif;
          background: #F8F9FB;
          min-height: 100%;
          padding: 28px 32px;
          box-sizing: border-box;
        }

        /* PAGE HEADER */
        .g-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .g-header-left h1 {
          font-size: 24px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0 0 3px;
          letter-spacing: -0.3px;
        }
        .g-header-left p {
          font-size: 13px;
          color: #8A94A8;
          margin: 0;
          font-weight: 500;
        }
        .g-guest-count {
          background: #FFF1EB;
          color: #FF6B35;
          font-size: 13px;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 20px;
        }

        /* FORM CARD */
        .g-form-card {
          background: #fff;
          border-radius: 18px;
          border: 1px solid #F0F2F7;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
          padding: 24px 28px;
          margin-bottom: 24px;
          animation: gFadeUp 0.35s ease both;
        }
        @keyframes gFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .g-form-title {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        .g-form-title-icon {
          width: 36px;
          height: 36px;
          background: #FFF1EB;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B35;
          flex-shrink: 0;
        }
        .g-form-title h2 {
          font-size: 16px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0;
        }

        .g-form-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .g-field {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .g-field label {
          font-size: 12px;
          font-weight: 700;
          color: #6B7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .g-field input {
          padding: 11px 14px;
          border: 1.5px solid #E8ECF4;
          border-radius: 10px;
          font-size: 14px;
          font-family: 'Nunito', sans-serif;
          font-weight: 600;
          color: #1A1D23;
          background: #FAFBFC;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .g-field input:focus {
          border-color: #FF6B35;
          box-shadow: 0 0 0 3px rgba(255,107,53,0.12);
          background: #fff;
        }
        .g-field input::placeholder {
          color: #B0B8CC;
          font-weight: 500;
        }

        .g-form-actions {
          grid-column: span 2;
          display: flex;
          gap: 10px;
          margin-top: 4px;
        }

        .g-btn-submit {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 11px 22px;
          background: #FF6B35;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(255,107,53,0.3);
          transition: background 0.15s, transform 0.15s;
        }
        .g-btn-submit:hover { background: #e85c26; transform: translateY(-1px); }
        .g-btn-submit:active { transform: translateY(0); }

        .g-btn-cancel {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 11px 20px;
          background: #F3F4F8;
          color: #6B7280;
          border: none;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
          transition: background 0.15s;
        }
        .g-btn-cancel:hover { background: #E8ECF4; color: #1A1D23; }

        /* TABLE CARD */
        .g-table-card {
          background: #fff;
          border-radius: 18px;
          border: 1px solid #F0F2F7;
          box-shadow: 0 2px 10px rgba(0,0,0,0.04);
          overflow: hidden;
          animation: gFadeUp 0.4s ease 0.1s both;
        }

        .g-table-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid #F0F2F7;
        }
        .g-table-header h2 {
          font-size: 16px;
          font-weight: 800;
          color: #1A1D23;
          margin: 0;
        }

        .g-table-wrap {
          overflow-x: auto;
        }

        table.g-table {
          width: 100%;
          border-collapse: collapse;
          font-family: 'Nunito', sans-serif;
        }
        .g-table thead tr {
          background: #F8F9FB;
        }
        .g-table th {
          padding: 12px 18px;
          font-size: 11px;
          font-weight: 800;
          color: #8A94A8;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          text-align: left;
          white-space: nowrap;
          border-bottom: 1px solid #F0F2F7;
        }
        .g-table td {
          padding: 14px 18px;
          font-size: 14px;
          color: #374151;
          font-weight: 600;
          border-bottom: 1px solid #F8F9FB;
          vertical-align: middle;
        }
        .g-table tbody tr:last-child td { border-bottom: none; }
        .g-table tbody tr {
          transition: background 0.12s;
        }
        .g-table tbody tr:hover {
          background: #FFFAF8;
        }

        /* ID badge */
        .g-id-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px;
          height: 28px;
          background: #F0F2F7;
          color: #6B7280;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 800;
        }

        /* Name cell */
        .g-name-cell {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .g-avatar {
          width: 34px;
          height: 34px;
          background: linear-gradient(135deg, #FF6B35, #FF8C42);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 800;
          color: #fff;
          flex-shrink: 0;
        }
        .g-name-text {
          font-size: 14px;
          font-weight: 700;
          color: #1A1D23;
        }

        /* Action buttons */
        .g-actions {
          display: flex;
          gap: 8px;
        }
        .g-btn-edit {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          background: #FFFBEB;
          color: #F59E0B;
          border: 1px solid #FDE68A;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
          transition: background 0.12s, transform 0.12s;
        }
        .g-btn-edit:hover { background: #FEF3C7; transform: translateY(-1px); }

        .g-btn-delete {
          display: flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          background: #FFF1F1;
          color: #EF4444;
          border: 1px solid #FECACA;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 700;
          font-family: 'Nunito', sans-serif;
          cursor: pointer;
          transition: background 0.12s, transform 0.12s;
        }
        .g-btn-delete:hover { background: #FEE2E2; transform: translateY(-1px); }

        /* Empty / loading states */
        .g-empty {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 52px 20px;
          color: #B0B8CC;
          gap: 10px;
        }
        .g-empty svg { opacity: 0.4; }
        .g-empty p { font-size: 14px; font-weight: 600; margin: 0; }

        .g-loading {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 52px;
          gap: 12px;
        }
        .g-spinner {
          width: 28px; height: 28px;
          border: 3px solid #F0F2F7;
          border-top-color: #FF6B35;
          border-radius: 50%;
          animation: gSpin 0.8s linear infinite;
        }
        @keyframes gSpin { to { transform: rotate(360deg); } }
        .g-loading p { font-size: 14px; color: #8A94A8; font-weight: 600; margin: 0; }

        @media (max-width: 700px) {
          .g-root { padding: 16px; }
          .g-form-grid { grid-template-columns: 1fr; }
          .g-form-actions { grid-column: span 1; }
        }
      `}</style>

      <div className="g-root">
        {/* Page Header */}
        <div className="g-header">
          <div className="g-header-left">
            <h1>Guests</h1>
            <p>Manage and track all hotel guests</p>
          </div>
          <span className="g-guest-count">
            {guests.length} Guest{guests.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Form Card */}
        <div className="g-form-card">
          <div className="g-form-title">
            <div className="g-form-title-icon">
              {editingId ? (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                  <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
              )}
            </div>
            <h2>{editingId ? "Edit Guest" : "Add New Guest"}</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="g-form-grid">
              <div className="g-field">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="full_name"
                  placeholder="e.g. Sok Dara"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="g-field">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  placeholder="e.g. 012 345 678"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="g-field">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="e.g. sokdara@email.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="g-field">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="e.g. Phnom Penh, Cambodia"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="g-form-actions">
                <button type="submit" className="g-btn-submit">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24">
                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {editingId ? "Update Guest" : "Add Guest"}
                </button>

                {editingId && (
                  <button type="button" onClick={resetForm} className="g-btn-cancel">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                      <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Table Card */}
        <div className="g-table-card">
          <div className="g-table-header">
            <h2>Guest List</h2>
          </div>

          <div className="g-table-wrap">
            {loading ? (
              <div className="g-loading">
                <div className="g-spinner" />
                <p>Loading guests...</p>
              </div>
            ) : guests.length === 0 ? (
              <div className="g-empty">
                <svg width="48" height="48" fill="none" viewBox="0 0 24 24">
                  <path d="M17 20H22V18C22 16.3431 20.6569 15 19 15C18.0444 15 17.1931 15.4468 16.6438 16.1429M7 20H2V18C2 16.3431 3.34315 15 5 15C5.95561 15 6.80686 15.4468 7.35625 16.1429M7 20H17M7 20V18C7 17.3438 7.12642 16.717 7.35625 16.1429M17 20V18C17 17.3438 16.8736 16.717 16.6438 16.1429M7.35625 16.1429C7.9328 14.8912 9.19952 14 12 14C14.8005 14 16.0672 14.8912 16.6438 16.1429M15 7C15 8.65685 13.6569 10 12 10C10.3431 10 9 8.65685 9 7C9 5.34315 10.3431 4 12 4C13.6569 4 15 5.34315 15 7Z" stroke="#B0B8CC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p>No guests found. Add your first guest above.</p>
              </div>
            ) : (
              <table className="g-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {guests.map((guest) => (
                    <tr key={guest.id}>
                      <td>
                        <span className="g-id-badge">#{guest.id}</span>
                      </td>
                      <td>
                        <div className="g-name-cell">
                          <div className="g-avatar">
                            {(guest.full_name || "?").charAt(0).toUpperCase()}
                          </div>
                          <span className="g-name-text">{guest.full_name}</span>
                        </div>
                      </td>
                      <td>{guest.phone || "—"}</td>
                      <td>{guest.email || "—"}</td>
                      <td>{guest.address || "—"}</td>
                      <td>
                        <div className="g-actions">
                          <button
                            className="g-btn-edit"
                            onClick={() => handleEdit(guest)}
                          >
                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
                              <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13M18.5 2.5C18.8978 2.10217 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10217 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Edit
                          </button>
                          <button
                            className="g-btn-delete"
                            onClick={() => handleDelete(guest.id)}
                          >
                            <svg width="13" height="13" fill="none" viewBox="0 0 24 24">
                              <path d="M3 6H5H21M8 6V4C8 3.46957 8.21071 2.96086 8.58579 2.58579C8.96086 2.21071 9.46957 2 10 2H14C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V6M19 6V20C19 20.5304 18.7893 21.0391 18.4142 21.4142C18.0391 21.7893 17.5304 22 17 22H7C6.46957 22 5.96086 21.7893 5.58579 21.4142C5.21071 21.0391 5 20.5304 5 20V6H19Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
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

export default Guests;