import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/customers/')
      .then(response => {
        console.log(response.data);
        setCustomers(response.data);
      })
      .catch(error => {
        console.error('Error fetching customers:', error);
      });
  }, []);

  const addCustomer = (e) => {
    e.preventDefault();
    if (!newCustomer.name || !newCustomer.email || !newCustomer.phone) {
  alert("All fields are required!");
  return;
}

    axios.post('http://127.0.0.1:8000/api/customers/', newCustomer)
      .then(response => {
        setCustomers([...customers, response.data]);
        setNewCustomer({ name: '', email: '', phone: '' }); // reset form
        alert("Customer added successfully!");
      })
      .catch(error => {
        console.error('Error adding customer:', error);
      });
  };

  return (
    <div>
      <h2 style={{ color: '#27ae60' }}>Customers</h2>
      <form onSubmit={addCustomer}>
  <input
    type="text"
    placeholder="Name"
    value={newCustomer.name}
    onChange={e => setNewCustomer({ ...newCustomer, name: e.target.value })}
    required
  />
  <input
    type="email"
    placeholder="Email"
    value={newCustomer.email}
    onChange={e => setNewCustomer({ ...newCustomer, email: e.target.value })}
    required
  />
  <input
    type="text"
    placeholder="Phone"
    value={newCustomer.phone}
    onChange={e => setNewCustomer({ ...newCustomer, phone: e.target.value })}
    required
  />
  <button type="submit">Add Customer</button>
</form>

      <ul>
        {customers.map(customer => (
          <li key={customer.id}>{customer.name} ({customer.email})</li>
        ))}
      </ul>
    </div>
  );
}
export default Customers;
