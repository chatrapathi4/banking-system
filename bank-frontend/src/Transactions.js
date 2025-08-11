import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [newTransaction, setNewTransaction] = useState({
    from_account: '',
    to_account: '',
    type: '',
    amount: ''});
  const [accounts, setAccounts] = useState([]);


const addTransaction = (e) => {
  e.preventDefault();

  if (parseFloat(newTransaction.amount) <= 0) {
    alert("Amount must be greater than zero!");
    return;
  }

  console.log('Submitting transaction:', newTransaction);

  axios.post('http://127.0.0.1:8000/api/transactions/', newTransaction)
    .then(response => {
      setTransactions([...transactions, response.data]);
      setNewTransaction({ from_account: '', to_account: '', type: '', amount: '' });
      alert("Transaction added successfully!");

    })
    .catch(error => {
      console.error('Error adding transaction:', error);
    });
};



  useEffect(() => {
  axios.get('http://127.0.0.1:8000/api/accounts/')
    .then(response => {
      setAccounts(response.data);
    })
    .catch(error => {
      console.error('Error fetching accounts:', error);
    });
}, []);



  return (
    <div>
      <h2 style={{ color: '#27ae60' }}>Transactions</h2>
      <form onSubmit={addTransaction}>
  <select
  value={newTransaction.from_account}
  onChange={e => setNewTransaction({ ...newTransaction, from_account: e.target.value })}
  required
>
  <option value="">From Account</option>
  {accounts.map(a => (
    <option key={a.id} value={a.id}>{a.account_type} (ID: {a.id})</option>
  ))}
</select>

<select
  value={newTransaction.to_account}
  onChange={e => setNewTransaction({ ...newTransaction, to_account: e.target.value })}
  required
>
  <option value="">To Account</option>
  {accounts.map(a => (
    <option key={a.id} value={a.id}>{a.account_type} (ID: {a.id})</option>
  ))}
</select>

   

  <input
    type="text"
    placeholder="Type (deposit/withdrawal)"
    value={newTransaction.type}
    onChange={e => setNewTransaction({ ...newTransaction, type: e.target.value })}
    required
  />
  <input
    type="number"
    placeholder="Amount"
    value={newTransaction.amount}
    onChange={e => setNewTransaction({ ...newTransaction, amount: e.target.value })}
    required
  />
  <button type="submit">Add Transaction</button>
</form>

      <ul>
        {transactions.map(tx => (
          <li key={tx.id}>
            {tx.type} - Amount: {tx.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Transactions;
