import { useSelector } from "react-redux";
import { TaskItem } from "./TaskItem";

export const TaskList = () => {
  const todos = useSelector((state) => state.todos);

  if (todos.length === 0) {
    return (
      <div className="text-center text-secondary py-5 border border-secondary rounded-3 mb-4">
        <i className="bi bi-clipboard-check fs-1 d-block mb-3"></i>
        <p className="mb-0">No tasks yet. Add your first task above.</p>
      </div>
    );
  }

  return (
    <ul className="list-group mb-4 task-list-scroll">
  {todos.map((todo) => (
    <TaskItem key={todo.id} todo={todo} />
  ))}
</ul>
  );
}