import { useState } from 'react'
import Expense from './components/Expense'
import { Route,Routes } from 'react-router-dom'
import ExpenseList from './components/ExpenseList'


function App() {
  const [expenses,setExpenses] = useState([])
  
  const deleteExpense =(id) =>{
    setExpenses(prev => prev.filter(item=>item.id !==id)
  );
  }
  
  return (
    
      <div>
       <Routes>
        <Route path="/" element={<Expense setExpenses={setExpenses} />} />
        <Route path="/expense-list" element={<ExpenseList expenses={expenses} deleteExpense={deleteExpense}  />} />
       </Routes>
      </div>
      
  )
}

export default App
