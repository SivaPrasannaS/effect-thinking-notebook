import React from 'react';

function StatusStamp({ label, value, tone }) {
  return (
    <article className={`status-stamp status-stamp--${tone}`}>
      <p className="status-stamp__label">{label}</p>
      <strong>{value}</strong>
    </article>
  );
}

export default StatusStamp;
