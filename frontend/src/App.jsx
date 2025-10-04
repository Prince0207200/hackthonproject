import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TicketForm from './components/TicketForm.jsx';
import TicketList from './components/TicketList.jsx';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
function App() {
  const [tickets, setTickets] = useState([]);

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:5000/tickets');
      setTickets(res.data);
    } catch (err) {
      console.error(err);
      toast.error('❌ Failed to load tickets');
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>💻 HelpDesk Mini</h1>
        <p>Manage tickets and comments efficiently</p>
      </header>

      {/* Pass down refresh + toast */}
      <TicketForm onTicketCreated={fetchTickets} />

      <TicketList tickets={tickets} />

      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;
