import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ComplaintCard from '../components/ComplaintCard';
import api from '../services/api';
import './AdminDashboard.css';

const DEPARTMENTS = [
  'All Departments',
  'Road & Development',
  'Sewage',
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Public Transport',
  'Parks & Recreation',
  'Other',
];

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDept, setFilterDept] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!user?.is_admin) {
      navigate('/login');
      return;
    }
    fetchComplaints();
  }, [filterDept]);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const result = await api.getComplaints('time', filterDept);
      if (result.success) {
        setComplaints(result.complaints);
      }
    } catch (err) {
      console.error('Failed to fetch:', err);
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (complaintId) => {
    if (!confirm('Are you sure you want to delete this complaint?')) return;
    try {
      const result = await api.deleteComplaint(complaintId);
      if (result.success) {
        setComplaints(prev => prev.filter(c => c.id !== complaintId));
        showToast('Complaint deleted successfully');
      } else {
        showToast(result.error || 'Delete failed', 'error');
      }
    } catch (err) {
      showToast('Network error', 'error');
    }
  };

  const handleStatusChange = async (complaintId, newStatus) => {
    try {
      const result = await api.updateStatus(complaintId, newStatus);
      if (result.success) {
        setComplaints(prev =>
          prev.map(c => c.id === complaintId ? { ...c, status: newStatus } : c)
        );
        showToast(`Status updated to ${newStatus}`);
      } else {
        showToast(result.error || 'Update failed', 'error');
      }
    } catch (err) {
      showToast('Network error', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const stats = {
    total: complaints.length,
    reported: complaints.filter(c => c.status === 'Reported').length,
    active: complaints.filter(c => c.status === 'Active').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
  };

  return (
    <div className="admin-page">
      {/* Admin Navbar */}
      <nav className="admin-navbar">
        <div className="admin-navbar-inner">
          <div className="admin-brand">
            <div className="admin-brand-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>
            </div>
            <span className="admin-brand-text">IssueBridge</span>
            <span className="admin-badge">Admin</span>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            Logout
          </button>
        </div>
      </nav>

      <div className="container-wide">
        {/* Stats */}
        <div className="admin-stats animate-fade-in-up">
          <div className="admin-stat-card">
            <span className="admin-stat-number">{stats.total}</span>
            <span className="admin-stat-label">Total</span>
          </div>
          <div className="admin-stat-card admin-stat-reported">
            <span className="admin-stat-number">{stats.reported}</span>
            <span className="admin-stat-label">Reported</span>
          </div>
          <div className="admin-stat-card admin-stat-active">
            <span className="admin-stat-number">{stats.active}</span>
            <span className="admin-stat-label">Active</span>
          </div>
          <div className="admin-stat-card admin-stat-progress">
            <span className="admin-stat-number">{stats.inProgress}</span>
            <span className="admin-stat-label">In Progress</span>
          </div>
          <div className="admin-stat-card admin-stat-resolved">
            <span className="admin-stat-number">{stats.resolved}</span>
            <span className="admin-stat-label">Resolved</span>
          </div>
        </div>

        {/* Filters */}
        <div className="admin-controls animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="admin-section-title">All Complaints</h2>
          <div className="admin-dept-tabs">
            {DEPARTMENTS.map(d => (
              <button
                key={d}
                className={`admin-dept-tab ${(d === 'All Departments' ? '' : d) === filterDept ? 'admin-dept-tab-active' : ''}`}
                onClick={() => setFilterDept(d === 'All Departments' ? '' : d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Complaints List */}
        {loading ? (
          <div className="admin-loading">Loading complaints...</div>
        ) : complaints.length === 0 ? (
          <div className="feed-empty animate-fade-in-up">
            <h3>No complaints found</h3>
            <p>No issues in this category yet</p>
          </div>
        ) : (
          <div className="admin-list">
            {complaints.map((complaint, index) => (
              <div
                key={complaint.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${(index + 2) * 0.06}s` }}
              >
                <ComplaintCard
                  complaint={complaint}
                  isAdmin={true}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
