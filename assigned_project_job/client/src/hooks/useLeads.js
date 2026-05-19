import { useState, useCallback } from 'react';
import * as leadService from '../services/leadService';

const useLeads = () => {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [stats, setStats] = useState({ new: 0, contacted: 0, converted: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLeads = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await leadService.getLeads(params);
      const { leads: data, total: t, pages: p } = res.data.data;
      setLeads(data);
      setTotal(t);
      setPages(p);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await leadService.getStats();
      setStats(res.data.data);
    } catch {
      // stats failure is non-critical, silently ignore
    }
  }, []);

  const addLead = useCallback(async (data, currentParams) => {
    setLoading(true);
    setError(null);
    try {
      await leadService.createLead(data);
      await Promise.all([fetchLeads(currentParams), fetchStats()]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create lead');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchLeads, fetchStats]);

  const changeStatus = useCallback(async (id, status) => {
    try {
      await leadService.updateLeadStatus(id, status);
      setLeads((prev) =>
        prev.map((l) => (l._id === id ? { ...l, status } : l))
      );
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  }, [fetchStats]);

  const removeLead = useCallback(async (id, currentParams) => {
    try {
      await leadService.deleteLead(id);
      setLeads((prev) => prev.filter((l) => l._id !== id));
      setTotal((prev) => prev - 1);
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete lead');
    }
  }, [fetchStats]);

  return {
    leads,
    total,
    pages,
    stats,
    loading,
    error,
    fetchLeads,
    fetchStats,
    addLead,
    changeStatus,
    removeLead,
  };
};

export default useLeads;
