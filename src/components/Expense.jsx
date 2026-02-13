import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Expense({setExpenses}) {

  const [text , setText] = useState("");
  const [amount,setAmount] = useState("");
  const [date,setDate] = useState("");
  const navigate = useNavigate();

  return(
    <div className="mt-10 w-full max-w-xl  mx-auto " >
      <h1 className="text-3xl font-bold text-center text-gray-800 tracking-wide ">Add Expense</h1>
     

      <form className="mt-10 flex flex-col border border-gray-600">
       
       <div className="flex flex-col gap-2  px-6 py-4 w-full">
         <label>Title : </label>
        <input 
          type="text"
          value={text}
          placeholder="where you have spend "
          onChange={(e) => setText(e.target.value)}
          className="border p-2 w-full"
        />
       </div>

       <div className="flex flex-col gap-2  px-6 py-4 w-full">
         <label >Amout :</label>
        <input 
          type="number"
          placeholder="In Rupees"
          value={amount}
          onChange={(e)=> setAmount(e.target.value)}
          className="border p-2 w-full"
        />
       </div>

       <div className="flex flex-col gap-2  px-6 py-4 w-full">
         <label>Date : </label>
        <input 
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
          className="border p-2"
        />
       </div>

        <button type="button"
           className="mx-auto mb-3 w-40 bg-blue-500 text-white py-2 rounded-md font-medium hover:bg-blue-600 transition duration-200 "

           onClick={()=> {
            const newExpense = {
              id:Date.now(),
              title:text,
              amount:amount,
              date: date
            };

            setExpenses(prev => [...prev , newExpense]);
            setText("");
            setAmount("");
            setDate("");
            navigate("/expense-list");
           }}
        >
          Add Expense
        </button>
      </form>
    </div>
  )
}

export default Expense;