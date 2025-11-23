
import Read from './components/Read'
import Create from './components/Create'
import { useState } from 'react'
import "tailwindcss";

const App = () => {
   const [todos, settodos] = useState([{ id: 1, title: "kaam karo", Isimportant: false }])
  return (
    <div className='flex w-screen h-screen bg-gray-700 p-10 '>
        <Create todos={todos} settodos={settodos}/>
         <Read todos={todos} settodos={settodos}/>
    </div>
  )
}
export default App