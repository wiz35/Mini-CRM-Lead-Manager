import { LEAD_STATUSES } from '../constants';

const StatusFilter = ({ value, onChange }) => (
  <select className="select" value={value} onChange={(e) => onChange(e.target.value)}>
    <option value="">All Statuses</option>
    {LEAD_STATUSES.map((s) => (
      <option key={s} value={s}>
        {s.charAt(0).toUpperCase() + s.slice(1)}
      </option>
    ))}
  </select>
);

export default StatusFilter;
