const API_BASE = 'http://localhost:8000/api';

const getHeaders = () => {
  const token = localStorage.getItem('issuebridge_token');
  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const api = {
  // Auth
  async register(data) {
    const res = await fetch(`${API_BASE}/auth/register.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async login(email, password) {
    const res = await fetch(`${API_BASE}/auth/login.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  // Complaints
  async getComplaints(sort = 'time', department = '') {
    const params = new URLSearchParams({ sort });
    if (department) params.append('department', department);
    const res = await fetch(`${API_BASE}/complaints/list.php?${params}`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async createComplaint(formData) {
    const res = await fetch(`${API_BASE}/complaints/create.php`, {
      method: 'POST',
      headers: getHeaders(),
      body: formData,
    });
    return res.json();
  },

  async deleteComplaint(complaintId) {
    const res = await fetch(`${API_BASE}/complaints/delete.php`, {
      method: 'POST',
      headers: { ...getHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint_id: complaintId }),
    });
    return res.json();
  },

  async updateStatus(complaintId, status) {
    const res = await fetch(`${API_BASE}/complaints/update_status.php`, {
      method: 'POST',
      headers: { ...getHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint_id: complaintId, status }),
    });
    return res.json();
  },

  // Upvotes
  async toggleUpvote(complaintId) {
    const res = await fetch(`${API_BASE}/upvotes/toggle.php`, {
      method: 'POST',
      headers: { ...getHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint_id: complaintId }),
    });
    return res.json();
  },

  // Comments
  async getComments(complaintId) {
    const res = await fetch(`${API_BASE}/comments/list.php?complaint_id=${complaintId}`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async addComment(complaintId, content) {
    const res = await fetch(`${API_BASE}/comments/create.php`, {
      method: 'POST',
      headers: { ...getHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint_id: complaintId, content }),
    });
    return res.json();
  },
};

export default api;
