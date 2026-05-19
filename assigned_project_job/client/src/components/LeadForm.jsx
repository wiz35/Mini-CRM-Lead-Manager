import { useState } from 'react';

const EMPTY_FORM = { name: '', email: '', phone: '', assignedTo: '' };

const LeadForm = ({ onAdd, loading }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    try {
      await onAdd(form);
      setForm(EMPTY_FORM);
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add lead');
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <h3>Add New Lead</h3>
      {formError && <p className="error-text">{formError}</p>}
      <div className="form-row">
        <input
          className="input"
          name="name"
          placeholder="Name *"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email *"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          className="input"
          name="assignedTo"
          placeholder="Assigned To"
          value={form.assignedTo}
          onChange={handleChange}
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add Lead'}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;
