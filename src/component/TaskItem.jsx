import React, { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

function TaskItem({task}) {
  
    const {dispatch}=useContext(TaskContext);
      if (!task) return null;

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
        <span>
            {task.title}
        </span>
         <div>
        <button
          onClick={() =>
            dispatch({ type: "TOGGLE_STATUS", payload: task.id })
          }
        >
          {task.completed ? "Undo" : "Done"}
        </button>
        <button
          onClick={() => dispatch({ type: "DELETE_TASK", payload: task.id })}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TaskItem