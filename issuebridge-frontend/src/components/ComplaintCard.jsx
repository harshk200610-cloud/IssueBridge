import { useState } from 'react';
import CommentSection from './CommentSection';
import ImageCarousel from './ImageCarousel';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './ComplaintCard.css';

const API_BASE = 'http://localhost:8000';

const statusClassMap = {
  'Reported': 'status-reported',
  'Active': 'status-active',
  'In Progress': 'status-in-progress',
  'Resolved': 'status-resolved',
};

export default function ComplaintCard({ complaint, onUpvoteUpdate, isAdmin, onDelete, onStatusChange }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [upvoting, setUpvoting] = useState(false);
  const [localUpvoted, setLocalUpvoted] = useState(complaint.user_upvoted);
  const [localCount, setLocalCount] = useState(parseInt(complaint.upvote_count) || 0);

  const handleUpvote = async () => {
    if (upvoting) return;
    setUpvoting(true);
    try {
      const result = await api.toggleUpvote(complaint.id);
      if (result.success) {
        const newUpvoted = result.action === 'added';
        setLocalUpvoted(newUpvoted);
        setLocalCount(result.upvote_count);
        if (onUpvoteUpdate) {
          onUpvoteUpdate(complaint.id, result.upvote_count, newUpvoted);
        }
      }
    } catch (err) {
      console.error('Upvote failed:', err);
    } finally {
      setUpvoting(false);
    }
  };

  const timeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const images = complaint.images?.map(img => `${API_BASE}/${img.image_path}`) || [];

  return (
    <div className="complaint-card card" id={`complaint-${complaint.id}`}>
      {/* Header */}
      <div className="cc-header">
        <div className="cc-header-left">
          <div className="cc-avatar">
            {complaint.reporter_name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
          </div>
          <div className="cc-reporter-info">
            <span className="cc-reporter-name">{complaint.reporter_name}</span>
            <span className="cc-time">{timeAgo(complaint.created_at)}</span>
          </div>
        </div>
        <div className="cc-header-right">
          <span className={`status-badge ${statusClassMap[complaint.status] || 'status-reported'}`}>
            {complaint.status}
          </span>
          <span className="dept-tag">{complaint.department}</span>
        </div>
      </div>

      {/* Images */}
      {images.length > 0 && (
        <div className="cc-images">
          <ImageCarousel images={images} />
        </div>
      )}

      {/* Location */}
      {complaint.location_text && (
        <div className="cc-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span>{complaint.location_text}</span>
        </div>
      )}

      {/* Description */}
      <div className="cc-description">
        <p>{complaint.description}</p>
      </div>

      {/* Actions */}
      <div className="cc-actions">
        <button
          className={`cc-action-btn cc-upvote-btn ${localUpvoted ? 'cc-upvoted' : ''}`}
          onClick={handleUpvote}
          disabled={upvoting}
          id={`upvote-${complaint.id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={localUpvoted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
            <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/>
          </svg>
          <span>{localCount}</span>
        </button>

        <button
          className={`cc-action-btn ${showComments ? 'cc-action-active' : ''}`}
          onClick={() => setShowComments(!showComments)}
          id={`comment-toggle-${complaint.id}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>{complaint.comment_count || 0}</span>
        </button>

        {isAdmin && (
          <div className="cc-admin-actions">
            <select
              className="cc-status-select"
              value={complaint.status}
              onChange={(e) => onStatusChange && onStatusChange(complaint.id, e.target.value)}
            >
              <option value="Reported">Reported</option>
              <option value="Active">Active</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => onDelete && onDelete(complaint.id)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Comments */}
      {showComments && (
        <CommentSection complaintId={complaint.id} />
      )}
    </div>
  );
}
