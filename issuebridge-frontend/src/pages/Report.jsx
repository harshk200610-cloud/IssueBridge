import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import LocationPicker from '../components/LocationPicker';
import api from '../services/api';
import './Report.css';

const DEPARTMENTS = [
  'Road & Development',
  'Sewage',
  'Water Supply',
  'Electricity',
  'Sanitation',
  'Public Transport',
  'Parks & Recreation',
  'Other',
];

export default function Report() {
  const { user } = useAuth();
  const [department, setDepartment] = useState('');
  const [location, setLocation] = useState(null);
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files]);
    
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImagePreviews(prev => [...prev, ev.target.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!department) {
      showToast('Please select a department', 'error');
      return;
    }
    if (!location) {
      showToast('Please select a location on the map', 'error');
      return;
    }
    if (!description.trim()) {
      showToast('Please add a description', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('department', department);
      formData.append('latitude', location.lat);
      formData.append('longitude', location.lng);
      formData.append('location_text', location.text);
      formData.append('description', description);
      
      images.forEach((img) => {
        formData.append('images[]', img);
      });

      const result = await api.createComplaint(formData);
      if (result.success) {
        showToast('🎉 Complaint successfully registered!', 'success');
        // Reset form
        setDepartment('');
        setLocation(null);
        setImages([]);
        setImagePreviews([]);
        setDescription('');
      } else {
        showToast(result.error || 'Failed to submit', 'error');
      }
    } catch (err) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="report-page">
      <div className="container">
        <div className="report-header animate-fade-in-up">
          <h1 className="report-title">Report an Issue</h1>
          <p className="report-subtitle">Help your community by reporting civic problems</p>
        </div>

        <form className="report-form animate-fade-in-up" onSubmit={handleSubmit} style={{ animationDelay: '0.1s' }}>
          {/* Reporter Name */}
          <div className="form-group">
            <label className="form-label">Reporter Name</label>
            <input
              type="text"
              className="form-input"
              value={user?.full_name || ''}
              disabled
              id="report-name"
            />
          </div>

          {/* Department */}
          <div className="form-group">
            <label className="form-label">Department Concerned</label>
            <select
              className="form-select"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              id="report-department"
            >
              <option value="">Select department...</option>
              {DEPARTMENTS.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="form-group">
            <label className="form-label">Location</label>
            <LocationPicker
              onLocationSelect={setLocation}
            />
          </div>

          {/* Images */}
          <div className="form-group">
            <label className="form-label">Upload Images</label>
            <div className="report-upload-area">
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageChange}
                className="report-file-input"
                id="report-images"
              />
              <label htmlFor="report-images" className="report-upload-label">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
                </svg>
                <span>Click to upload images</span>
                <span className="report-upload-hint">You can select multiple images</span>
              </label>
            </div>

            {imagePreviews.length > 0 && (
              <div className="report-previews">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="report-preview-item">
                    <img src={preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="report-preview-remove"
                      onClick={() => removeImage(index)}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Describe the issue in detail — what is the problem, where exactly, how severe is it, and any other relevant information..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              id="report-description"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary report-submit"
            disabled={submitting}
            id="report-submit"
          >
            {submitting ? (
              <span className="btn-loader"></span>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                Submit Report
              </>
            )}
          </button>
        </form>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            {toast.type === 'success' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-teal)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-rose)" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            )}
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}
