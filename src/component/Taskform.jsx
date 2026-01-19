import React, { use, useContext, useRef, useState } from 'react'
import { TaskContext } from '../context/TaskContext';
import { type } from '@testing-library/user-event/dist/type';

function Taskform() {
const[title,setTitle]=useState("");
const inputRef=useRef();
const {dispatch}=useContext(TaskContext);
const handelSubmit=e=>{
    e.preventDefault();
    if(!title.trim())return;
    const newtask={
        id:Date.now(),
      title,
      completed: false
    };
    dispatch({type:"ADD_TASK",payloaad:newtask});
    setTitle("");
    inputRef.current.focus();
}

  return (
    <form onSubmit={handelSubmit}>
        <input 
        type='text'
        placeholder='Enter YourTask..............'
        value={title}
        ref={inputRef}
        onChange={e=>setTitle(e.target.value)}
        
        ></input> 
        <button type='submit'> add Task</button>


    </form>
  )
}

export default Taskform