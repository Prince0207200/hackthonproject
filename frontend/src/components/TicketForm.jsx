import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

function TicketForm({ onTicketCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sla_deadline = new Date(Date.now() + 48 * 3600 * 1000)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ');

    try {
      await axios.post('http://localhost:5000/tickets', { 
        title, 
        description, 
        sla_deadline 
      });

      setTitle('');
      setDescription('');

      toast.success('✅ Ticket created!');
      if (onTicketCreated) onTicketCreated();  // refresh tickets
    } catch (err) {
      console.error(err);
      toast.error('❌ Error creating ticket');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="ticket-form">
      <input 
        type="text"
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Title" 
        required 
      />
      <textarea 
        value={description} 
        onChange={(e) => setDescription(e.target.value)} 
        placeholder="Description" 
        required 
      />
      <button type="submit">Create Ticket</button>
    </form>
  );
}

export default TicketForm;
