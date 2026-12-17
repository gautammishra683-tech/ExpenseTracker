function TransactionList({ Transaction ,onDelete }) {
  return (
    <div className="transaction-List">
      <h3>Transaction History</h3>

      {Transaction.length === 0 ? (
        <p>No transactions yet</p>) :
        (Transaction.map((item) => (
          <div className="transaction-item" key={item.id}>

            <span>{item.title}</span>

            <span>₹{item.amount}</span>
             <button
              className="delete-btn"
              onClick={() => onDelete(item.id)}
            >
              Delete
            </button>


          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;