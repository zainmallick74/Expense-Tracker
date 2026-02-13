function ExpenseList({expenses , deleteExpense}) {

  const total = expenses.reduce(
    (sum,item) => sum+Number(item.amount),
    0
  );

  return(
    <div className=" min-h-screen flex flex-col m-10 max-w-5xl mx-auto">
       <h1 className="mx-auto text-3xl mt-3 text-gray-700 font-bold">Expence List</h1>
       
      
      {expenses.map ((item,index) => (
        <div
        className="bg-white rounded-lg shadow-md p-8 mb-5 flex justify-between items-center mt-3 " 
        key={index}>
          
         <div className="flex flex-col gap-2">
           <h2 className="text-lg font-semibold text-gray-800">{item.title}</h2>
           <p className="text-gray-500 text-sm">{item.date}</p>
         </div>

          <div  className="flex gap-3">
            <p className="text-blue-600 font-bold text-lg">₹{item.amount}</p>
            <button
             onClick={()=> deleteExpense(item.id)}
             className="border p-1 bg-red-600 rounded-lg cursor-pointer shadow-md ">Delete </button>
          </div>
        </div>
      ))}

     <div className=" flex justify-center mt-8 gap-5">
       <label className="text-2xl">Total: </label>
      <input  

        type="number"
        value={total}
        placeholder="0"
        className="border border-gray-500 rounded-md p-2"
      />
     </div>

    </div>
  )
}

export default ExpenseList;