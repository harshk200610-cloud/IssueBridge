import { useState, useEffect } from 'react';
import api from '../services/api';
import ComplaintCard from '../components/ComplaintCard';
import './Feed.css';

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

export default function Feed() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('time');
  const [filterDept, setFilterDept] = useState('');

  const fetchComplaints = async () => {
    try {
      const result = await api.getComplaints(sortBy, filterDept);
      if (result.success) {
        setComplaints(result.complaints);
      }
    } catch (err) {
      console.error('Failed to fetch complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchComplaints();
  }, [sortBy, filterDept]);

  const handleUpvoteUpdate = (complaintId, newCount, userUpvoted) => {
    setComplaints(prev =>
      prev.map(c =>
        c.id === complaintId
          ? { ...c, upvote_count: newCount, user_upvoted: userUpvoted }
          : c
      )
    );
  };

  return (
    <div className="feed-page">
      <div className="container">
        <div className="feed-header animate-fade-in-up">
          <div className="feed-header-text">
            <h1 className="feed-title">Community Feed</h1>
            <p className="feed-subtitle">Stay updated with civic issues in your area</p>
          </div>

          <div className="feed-controls">
            <div className="feed-filter">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              <select
                className="form-select feed-select"
                value={filterDept}
                onChange={(e) => setFilterDept(e.target.value)}
                id="feed-dept-filter"
              >
                {DEPARTMENTS.map(d => (
                  <option key={d} value={d === 'All Departments' ? '' : d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="feed-sort">
              <button
                className={`feed-sort-btn ${sortBy === 'time' ? 'feed-sort-active' : ''}`}
                onClick={() => setSortBy('time')}
                id="sort-time"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Latest
              </button>
              <button
                className={`feed-sort-btn ${sortBy === 'department' ? 'feed-sort-active' : ''}`}
                onClick={() => setSortBy('department')}
                id="sort-dept"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                Department
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="feed-loading">
            {[1, 2, 3].map(i => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-header">
                  <div className="skeleton-circle"></div>
                  <div className="skeleton-line skeleton-line-sm"></div>
                </div>
                <div className="skeleton-image"></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-line skeleton-line-md"></div>
              </div>
            ))}
          </div>
        ) : complaints.length === 0 ? (
          <div className="feed-empty animate-fade-in-up">
            <div className="feed-empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>No Issues Reported Yet</h3>
            <p>Be the first to report a civic issue in your community!</p>
          </div>
        ) : (
          <div className="feed-list">
            {complaints.map((complaint, index) => (
              <div
                key={complaint.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <ComplaintCard
                  complaint={complaint}
                  onUpvoteUpdate={handleUpvoteUpdate}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
