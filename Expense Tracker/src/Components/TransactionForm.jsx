import {useState} from "react"


function TransactionForm({ onAddTransaction }) {
    const[amount,SetAmount]= useState("")
    const [title,SetTitle]= useState("")
    function handleSubmit(e){
        e.preventDefault()
        if(title.trim=== "" || amount===""){
         alert("Please fill all fields");
      return;
        }
        onAddTransaction({
       id: Date.now(),
      title: title,
      amount: Number(amount)
        })
       SetTitle("")
       SetAmount("")
        
    }
    return (
        <form  onSubmit={handleSubmit}>
            <div>
                <h3>Add Transaction</h3>

                <input type="text"
                 placeholder="Enter title"
                 value={title}
                 onChange={(e) => SetTitle(e.target.value)} />

                <input  
                value={amount}
                onChange={(e) => SetAmount(e.target.value)}
                type="number"
                 placeholder="Enter amount" />

                <button type ="submit" >Add Transaction</button>
            </div>
        </form >
            );
}

            export default TransactionForm;