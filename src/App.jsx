import { useState } from "react";
import TaskInput from "./components/TaskInput";
import Tasks from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [completed, setCompleted] = useState(false);

  function handleTasks(task) {
    setTasks((tasks) => [...tasks, task]);
    console.log(tasks);
  }
  function handleCompleted(id) {
    setTasks((tasks) =>
      setCompleted(
        tasks.map((task) => {
          if (task.id === id) {
            return { ...task, completed: !task.completed };
          }
          return task;
        }),
      ),
    );
  }

  return (
    <>
      <TaskInput handleTasks={handleTasks} completed={completed} />
      <Tasks tasks={tasks} handleCompleted={handleCompleted} />
    </>
  );
}

export default App;
