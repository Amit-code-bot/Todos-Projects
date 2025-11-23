import React from 'react'
import { useState } from 'react'
import "tailwindcss";

const Read = (props) => {
   const todos = props.todos
   const settodos = props.settodos
   const DeleteHandler = (id) => {
      const filterTodo = todos.filter((todo) => todo.id != id)
      settodos(filterTodo)
   }
   
    const renderrodos = todos.map((todo) => {
    return <li key={todo.id} className='p-4 bg-gray-900 rounded-2xl mb-4'>
       {todo.title}  {""}
       <span className='ml-120 bg-red-400 text-black rounded-xl px-2 py-1 ' onClick={() => DeleteHandler(todo.id)}>Delete</span>
    </li>
  })
  return (
      <div className='w-[40%] p-10'>
         <h1 className='text-5xl mb-10 font-thin text-white'>  <span className='text-red-400'>pending</span> todos</h1>
         <ol className='text-xl text-green-300'>{renderrodos}</ol>
      </div>
  )
}

export default Read