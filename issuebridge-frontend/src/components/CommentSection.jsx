import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import './CommentSection.css';

export default function CommentSection({ complaintId }) {
  const { user, getInitials } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    fetchComments();
  }, [complaintId]);

  const fetchComments = async () => {
    try {
      const result = await api.getComments(complaintId);
      if (result.success) {
        setComments(result.comments);
      }
    } catch (err) {
      console.error('Failed to load comments:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || submitting) return;

    setSubmitting(true);
    try {
      const result = await api.addComment(complaintId, newComment.trim());
      if (result.success) {
        setComments(prev => [...prev, result.comment]);
        setNewComment('');
      }
    } catch (err) {
      console.error('Failed to add comment:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const timeAgo = (dateStr) => {
    const now = new Date();
    const date = new Date(dateStr);
    const diff = Math.floor((now - date) / 1000);
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  };

  return (
    <div className="comment-section animate-fade-in">
      {loading ? (
        <div className="comment-loading">Loading comments...</div>
      ) : (
        <>
          <div className="comment-list">
            {comments.length === 0 && (
              <p className="comment-empty">No comments yet. Be the first!</p>
            )}
            {comments.map((comment) => (
              <div key={comment.id} className="comment-item">
                <div className="comment-avatar">
                  {getInitials(comment.user_name)}
                </div>
                <div className="comment-body">
                  <div className="comment-meta">
                    <span className="comment-author">{comment.user_name}</span>
                    <span className="comment-time">{timeAgo(comment.created_at)}</span>
                  </div>
                  <p className="comment-text">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>

          <form className="comment-form" onSubmit={handleSubmit}>
            <div className="comment-input-avatar">
              {user ? getInitials(user.full_name) : '?'}
            </div>
            <input
              ref={inputRef}
              type="text"
              className="comment-input"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={submitting}
            />
            <button
              type="submit"
              className="comment-submit"
              disabled={!newComment.trim() || submitting}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </form>
        </>
      )}
    </div>
  );
}
