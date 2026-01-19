import React, { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'
import TaskItem from './TaskItem';

const TaskList = () => {
  const { tasks } = useContext(TaskContext);

  if (!tasks || tasks.length === 0) return <p>No tasks yet!</p>;

  return (
    <div>
      {tasks.map(task =>
        task ? <TaskItem key={task.id} task={task} /> : null
      )}
    </div>
  );
};

export default TaskList