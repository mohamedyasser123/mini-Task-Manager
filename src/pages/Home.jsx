import Taskform from "../component/Taskform";

import TaskList from "../component/TaskList";

const Home = () => {
  return (
    <div >
      <h1>Task Manager</h1>
      <Taskform />
      <TaskList />
    </div>
  );
};

export default Home;