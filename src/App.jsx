import { useState } from "react";
import TaskInput from "./components/TaskInput";
import Tasks from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [addTask, setAddTask] = useState(false);

  function handleTasks(task) {
    setTasks((tasks) => [...tasks, task]);
    console.log(tasks);
  }
  //
  function handleCompleted(id) {
    setTasks((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }
  function handleDelete(id) {
    setTasks((tasks) => tasks.filter((task) => task.id !== id));
  }

  return (
    <section className="bg-[rgb(240,240,240)] min-h-screen">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold text-center p-6">Task Guru</h1>

        <p className="text-center p-6">
          Manage your daily tasks efficiently with our simple task manager.
        </p>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          onClick={() => setAddTask(!addTask)}
        >
          {addTask ? "Cancel" : "Add Task"}
        </button>
      </div>
      {addTask && <TaskInput onHandleTasks={handleTasks} />}
      <Tasks
        tasks={tasks}
        handleCompleted={handleCompleted}
        handleDelete={handleDelete}
      />
    </section>
  );
}

export default App;
