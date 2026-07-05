import { clearCompleted } from "../redux/todoSlice";
import { useDispatch, useSelector } from "react-redux";
import { Row, Col, Card, Button } from "react-bootstrap";

export const TaskStats = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;

  return (
    <section className="pt-2" id="stats">
      <Row className="g-3 mb-4">
        <Col xs={4}>
          <Card className="bg-dark text-light border-secondary text-center h-100">
            <Card.Body className="p-3">
              <p className="text-secondary small mb-1">Total</p>
              <p className="h4 mb-0">{total}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={4}>
          <Card className="bg-dark text-light border-secondary text-center h-100">
            <Card.Body className="p-3">
              <p className="text-secondary small mb-1">Completed</p>
              <p className="h4 mb-0 text-success">{completed}</p>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={4}>
          <Card className="bg-dark text-light border-secondary text-center h-100">
            <Card.Body className="p-3">
              <p className="text-secondary small mb-1">Pending</p>
              <p className="h4 mb-0 text-warning">{pending}</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Button
        variant="outline-danger"
        className="w-100"
        onClick={() => dispatch(clearCompleted())}
        disabled={completed === 0}
      >
        <i className="bi bi-check2-all me-2"></i>
        Clear Completed Tasks
      </Button>
    </section>
  );
};