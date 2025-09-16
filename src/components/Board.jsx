import Column from "./Column";

export default function Board({ tasks, onDropTask }) {
  return (
    <div className="flex gap-4 mt-6">
      <Column 
        title="To Do" 
        status="todo" 
        tasks={tasks} 
        onDropTask={onDropTask} 
      />
      <Column 
        title="In Progress" 
        status="inprogress" 
        tasks={tasks} 
        onDropTask={onDropTask} 
      />
      <Column 
        title="Done" 
        status="done" 
        tasks={tasks} 
        onDropTask={onDropTask} 
      />
    </div>
  );
}
