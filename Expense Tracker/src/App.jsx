import { useState } from "react"
import Header from "./Components/Header";
import Balance from "./Components/Balance";
import Summary from "./Components/Summary";
import TransactionForm from "./Components/TransactionForm";
import TransactionList from "./Components/TransactionList";
import "./App.css"

function App() {
  function addTransaction(Transaction) {
    SetTransactions([...Transactions, Transaction])

  }
  function deleteTransaction(id){
    SetTransactions( Transactions.filter((item)=> item.id !== id))

  }

  const [Transactions, SetTransactions] = useState([])

  const income = Transactions.filter((item) => item.amount > 0)
    .reduce((total, item) => total + item.amount, 0)

  const expense = Transactions.filter((item) => item.amount < 0)
    .reduce((total, item) => total + Math.abs(item.amount), 0)

  const balance = income - expense;
  


  return (
    <div className="container">

      <Header />

      <Balance balance={balance} />

      <Summary income={income} expense={expense} />
      <TransactionForm
        onAddTransaction={addTransaction} />

      <TransactionList Transaction={Transactions} 
      onDelete= {deleteTransaction} />

    </div>
  );
}

export default App;