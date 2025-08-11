import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [newAccount, setNewAccount] = useState({ customer: '', account_type: '', balance: '' });
  const [customers, setCustomers] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState('');
const [selectedBalance, setSelectedBalance] = useState(null);
const totalBalance = accounts.reduce((sum, a) => sum + parseFloat(a.balance), 0);



const addAccount = (e) => {
  e.preventDefault();
  if (parseFloat(newAccount.balance) < 0) {
  alert("Balance cannot be negative!");
  return;
}

  axios.post('http://127.0.0.1:8000/api/accounts/', newAccount)
    .then(response => {
      setAccounts([...accounts, response.data]);
      setNewAccount({ customer: '', account_type: '', balance: '' }); // reset
      alert("Account added successfully!");

    })
    .catch(error => {
      console.error('Error adding account:', error);
    });
};


  useEffect(() => {
  axios.get('http://127.0.0.1:8000/api/customers/')
    .then(response => {
      setCustomers(response.data);
    })
    .catch(error => {
      console.error('Error fetching customers:', error);
    });
}, []);


  return (
    <div>
      <h2 style={{ color: '#27ae60' }}>Accounts</h2>
      <form onSubmit={addAccount}>
  <select
  value={newAccount.customer}
  onChange={e => setNewAccount({ ...newAccount, customer: e.target.value })}
  required
>
  <option value="">Select Customer</option>
  {customers.map(c => (
    <option key={c.id} value={c.id}>{c.name}</option>
  ))}
</select>

  <input
    type="text"
    placeholder="Account Type"
    value={newAccount.account_type}
    onChange={e => setNewAccount({ ...newAccount, account_type: e.target.value })}
    required
  />
  <input
    type="number"
    placeholder="Balance"
    value={newAccount.balance}
    onChange={e => setNewAccount({ ...newAccount, balance: e.target.value })}
    required
  />
  <button type="submit">Add Account</button>
</form>


      <ul>
        {accounts.map(account => (
          <li key={account.id}>
            {account.account_type} - Balance: {account.balance}
          </li>
        ))}
      </ul>
      <h3>Check Account Balance</h3>
      <h4>Total Balance: ₹ {totalBalance}</h4>
<select
  value={selectedAccountId}
  onChange={e => setSelectedAccountId(e.target.value)}
>
  <option value="">Select Account</option>
  {accounts.map(a => (
    <option key={a.id} value={a.id}>
      {a.account_type} (ID: {a.id})
    </option>
  ))}
</select>
<button
  onClick={() => {
    const account = accounts.find(a => a.id === parseInt(selectedAccountId));

    if (account) {
      setSelectedBalance(account.balance);
    } else {
      setSelectedBalance(null);
    }
  }}
>
  Show Balance
</button>
{selectedBalance !== null && (
  <p>Balance: ₹ {selectedBalance}</p>
  
)}

    </div>
  );
}

export default Accounts;
