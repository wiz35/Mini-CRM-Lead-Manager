import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import AnalyticsCard from '../components/AnalyticsCard';
import LeadForm from '../components/LeadForm';
import SearchBar from '../components/SearchBar';
import StatusFilter from '../components/StatusFilter';
import LeadTable from '../components/LeadTable';
import Pagination from '../components/Pagination';
import useLeads from '../hooks/useLeads';
import useDebounce from '../hooks/useDebounce';
import { DEFAULT_PAGE_SIZE, DEBOUNCE_DELAY } from '../constants';

const DashboardPage = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, DEBOUNCE_DELAY);

  const {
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
  } = useLeads();

  const currentParams = {
    search: debouncedSearch,
    status: statusFilter,
    page,
    limit: DEFAULT_PAGE_SIZE,
  };

  useEffect(() => {
    fetchLeads(currentParams);
  }, [debouncedSearch, statusFilter, page]);

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSearchChange = useCallback((val) => {
    setSearch(val);
    setPage(1);
  }, []);

  const handleStatusFilterChange = useCallback((val) => {
    setStatusFilter(val);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage) => {
    setPage(newPage);
  }, []);

  const handleAdd = useCallback(
    (data) => addLead(data, { ...currentParams, page: 1 }),
    [addLead, debouncedSearch, statusFilter]
  );

  const handleStatusChange = useCallback(
    (id, status) => changeStatus(id, status),
    [changeStatus]
  );

  const handleDelete = useCallback(
    (id) => removeLead(id, currentParams),
    [removeLead, debouncedSearch, statusFilter, page]
  );

  return (
    <div className="dashboard">
      <Navbar />
      <main className="dashboard-main">
        <div className="analytics-row">
          <AnalyticsCard label="New" count={stats.new} colorClass="card-blue" />
          <AnalyticsCard label="Contacted" count={stats.contacted} colorClass="card-yellow" />
          <AnalyticsCard label="Converted" count={stats.converted} colorClass="card-green" />
          <AnalyticsCard label="Total" count={stats.new + stats.contacted + stats.converted} colorClass="card-gray" />
        </div>

        <LeadForm onAdd={handleAdd} loading={loading} />

        <div className="controls-row">
          <SearchBar value={search} onChange={handleSearchChange} />
          <StatusFilter value={statusFilter} onChange={handleStatusFilterChange} />
          <span className="total-count">{total} lead{total !== 1 ? 's' : ''}</span>
        </div>

        {error && <p className="error-text">{error}</p>}

        {loading && leads.length === 0 ? (
          <p className="loading-text">Loading leads...</p>
        ) : (
          <LeadTable
            leads={leads}
            onStatusChange={handleStatusChange}
            onDelete={handleDelete}
          />
        )}

        <Pagination page={page} pages={pages} onPageChange={handlePageChange} />
      </main>
    </div>
  );
};

export default DashboardPage;
