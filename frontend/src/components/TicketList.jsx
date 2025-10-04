import React from 'react';
import Comments from './Comments';

function TicketList({ tickets }) {
  return (
    <div className="tickets-container">
      <h2>Tickets</h2>
      {tickets.map(ticket => (
        <div 
          key={ticket.id} 
          className={`ticket ${new Date(ticket.sla_deadline) < new Date() ? 'sla-overdue' : ''}`}
        >
          <h3>{ticket.title}</h3>
          <p>{ticket.description}</p>
          <p>Status: {ticket.status}</p>
          <p>SLA Deadline: {new Date(ticket.sla_deadline).toLocaleString()}</p>

          <Comments ticketId={ticket.id} />
        </div>
      ))}
    </div>
  );
}

export default TicketList;
