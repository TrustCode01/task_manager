import { useState } from "react";
const TaskInput = ({ onHandleTasks, completed }) => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (!detail) return;
    const newTask = { id: Date.now(), title, detail, completed: completed };
    onHandleTasks(newTask);
    setDetail("");
    setTitle("");
  }
  return (
    <form className="w-6/10 mx-auto p-6">
      <h3 className="text-2xl font-bold m-6 text-center">Task Input</h3>
      <fieldset>
        <legend className="text-center mb-4">Task Details</legend>
        <label htmlFor="title" className="flex flex-col">
          Title:
          <input
            type="text"
            name="title"
            id="title"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-200 p-1 rounded-lg"
          />
        </label>
        <label htmlFor="detail" className="flex flex-col">
          Task:
          <textarea
            name="task_details"
            id="detail"
            cols={30}
            rows={5}
            placeholder="Enter Task detail"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            className="border p-1 border-gray-200 rounded-lg"
          ></textarea>
        </label>
      </fieldset>
      <button
        type="submit"
        onClick={handleSubmit}
        className="bg-blue-600 rounded-2xl text-white px-3 py-1 mt-2 cursor-pointer hover:bg-blue-700"
      >
        Submit
      </button>
    </form>
  );
};

export default TaskInput;
