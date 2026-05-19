import axiosInstance from './axiosInstance';

export const getLeads = (params) => axiosInstance.get('/api/leads', { params });

export const getStats = () => axiosInstance.get('/api/leads/stats');

export const createLead = (data) => axiosInstance.post('/api/leads', data);

export const updateLeadStatus = (id, status) =>
  axiosInstance.patch(`/api/leads/${id}`, { status });

export const deleteLead = (id) => axiosInstance.delete(`/api/leads/${id}`);
