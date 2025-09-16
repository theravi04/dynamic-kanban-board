import TaskCard from "./TaskCard";

export default function Column({ title, status, tasks, onDropTask }) {
  const handleDrop = (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    onDropTask(taskId, status);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('border-gray-400');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('border-gray-400');
  };

  return (
    <div
      className="flex-1 min-h-96 p-4 border-2 border-dashed border-gray-200 rounded-lg"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={(e) => {
        handleDrop(e);
        e.currentTarget.classList.remove('border-gray-400');
      }}
    >
      <h3 className="font-bold text-lg mb-4 text-center border-b border-gray-200 pb-2">
        {title}
      </h3>
      <div className="space-y-2">
        {tasks
          .filter((t) => t.status === status)
          .map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
      </div>
    </div>
  );
}
