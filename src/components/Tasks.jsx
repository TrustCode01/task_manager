function Tasks({ tasks, handleCompleted, handleDelete }) {
  return (
    <section className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ">
      {tasks.map((task) => (
        <article
          key={task.id}
          className={`shadow-xl p-4 rounded-2xl bg-[rgb(240,240,240)] flex justify-between ${task.completed ? "line-through text-gray-500" : ""}`}
        >
          <div>
            <h4 className="text-lg font-bold">{task.title}</h4>
            <p>{task.detail}</p>
          </div>
          <div className=" flex flex-col gap-4">
            <button
              className="cursor-pointer"
              onClick={() => handleCompleted(task.id)}
            >
              ✅
            </button>
            <button
              className="cursor-pointer"
              onClick={() => handleDelete(task.id)}
            >
              ❌
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Tasks;
