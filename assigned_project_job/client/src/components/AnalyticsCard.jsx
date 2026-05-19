const AnalyticsCard = ({ label, count, colorClass }) => (
  <div className={`analytics-card ${colorClass}`}>
    <div className="analytics-count">{count}</div>
    <div className="analytics-label">{label}</div>
  </div>
);

export default AnalyticsCard;
