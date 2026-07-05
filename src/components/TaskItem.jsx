
import { useDispatch } from "react-redux";
import { Badge, Button, Form } from "react-bootstrap";
import { deleteTask, toggleTask } from "../redux/todoSlice";

export const TaskItem = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <li className="list-group-item bg-dark text-light border-secondary d-flex justify-content-between align-items-center gap-3 py-3">
      <div className="d-flex align-items-center gap-3 flex-grow-1">
        <Form.Check
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTask(todo.id))}
          aria-label={`Mark ${todo.text} as completed`}
          className="m-0"
        />

        <span
          className={
            todo.completed
              ? "text-decoration-line-through text-secondary"
              : "fw-medium"
          }
        >
          {todo.text}
        </span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <Badge bg={todo.completed ? "success" : "warning"} text="dark" pill>
          {todo.completed ? "Completed" : "Pending"}
        </Badge>

        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => dispatch(deleteTask(todo.id))}
          aria-label={`Delete ${todo.text}`}
        >
          <i className="bi bi-trash3"></i>
        </Button>
      </div>
    </li>
  );
};
