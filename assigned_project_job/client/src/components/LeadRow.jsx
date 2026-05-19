import { useCallback } from 'react';
import { LEAD_STATUSES } from '../constants';

const STATUS_COLORS = {
  new: 'badge-blue',
  contacted: 'badge-yellow',
  converted: 'badge-green',
};

const LeadRow = ({ lead, onStatusChange, onDelete }) => {
  const handleStatusChange = useCallback(
    (e) => onStatusChange(lead._id, e.target.value),
    [lead._id, onStatusChange]
  );

  const handleDelete = useCallback(
    () => onDelete(lead._id),
    [lead._id, onDelete]
  );

  return (
    <tr>
      <td>{lead.name}</td>
      <td>{lead.email}</td>
      <td>{lead.phone || '—'}</td>
      <td>{lead.assignedTo || '—'}</td>
      <td>
        <span className={`badge ${STATUS_COLORS[lead.status]}`}>
          {lead.status}
        </span>
      </td>
      <td>
        <select className="select select-sm" value={lead.status} onChange={handleStatusChange}>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </td>
      <td>
        <button className="btn btn-danger btn-sm" onClick={handleDelete}>
          Delete
        </button>
      </td>
    </tr>
  );
};

export default LeadRow;
