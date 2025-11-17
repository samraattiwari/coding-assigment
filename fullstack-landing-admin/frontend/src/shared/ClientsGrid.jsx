import React from 'react';

export default function ClientsGrid({ clients = [] }) {
  if (!clients.length) return <p>No clients yet.</p>;
  return (
    <div className="grid clients-grid">
      {clients.map(c => (
        <div key={c._id} className="card client-card">
          {c.imageUrl && <img src={c.imageUrl} alt={c.name} style={{width:'120px', height:'120px', objectFit:'cover', borderRadius:8}} />}
          <div style={{padding:'8px'}}>
            <h4>{c.name}</h4>
            <small>{c.designation}</small>
            <p>{c.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
