
function Summary({ income, expense }) {
  return (
    <div className="summary">

      <div>
        <h3>Income</h3>
        <p>₹{income}</p>
      </div>

      <div>
        <h3>Expense</h3>
        <p>₹{expense}</p>
      </div>

    </div>
  );
}

export default Summary;
