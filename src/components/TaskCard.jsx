export default function TaskCard({ task }) {
  return (
    <div
      className="border border-gray-300 p-3 mb-2 rounded shadow-sm cursor-move hover:shadow-md transition-shadow"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
    >
      <h4 className="font-semibold text-sm mb-1 break-words">{task.title}</h4>
      <p className="text-xs text-gray-600 break-words">{task.desc}</p>
    </div>
  );
}
