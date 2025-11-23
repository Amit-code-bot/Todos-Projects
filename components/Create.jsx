import React from 'react'
import { useState } from 'react'
import { nanoid } from 'nanoid'

const Create = (props) => {
       const todos = props.todos
       const settodos = props.settodos
       const [title, settitle] = useState("")
       const submitHandler = (e) => {
       e.preventDefault()
       const newtodo = {
       id: nanoid(),
       title: title,
       Isimportant: true,
    }

    let copytodos = [...todos];
    copytodos.push(newtodo)
    settodos(copytodos)

    settitle("")
  }
  
  return (
    <div className=' w-[60%] p-10 '>
         <h1 className='text-6xl mb-10 font-thin text-white'>Set <span className='text-red-400'>Reminders</span> <br />for Tasks</h1>
        <form  onSubmit={submitHandler}>
        <input className='mt-5 text-orange-400  border-b w-[70%] text-2xl font-thin outline-0 border-amber-500'
          onChange={(e) => settitle(e.target.value)}
          value={title}
          placeholder=' Task'
          type="text" /> <br />
  
        <br />
        <button className='text-xl px-10 py-2 mt-10 bg-orange-200 border rounded-2xl cursor-pointer'>Create todo</button>
      
      </form>
    </div>
  )
}

export default Create