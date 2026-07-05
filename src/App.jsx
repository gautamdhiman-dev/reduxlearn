import { NavBar } from "./components/NavBar";
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";
import { TaskStats } from "./components/TaskStats";
import { Footer } from "./components/Footer";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Container, Card, Row, Col, Badge } from "react-bootstrap";

export default function App() {
  const todos = useSelector((state) => state.todos);

  const pendingTasks = todos.filter((task) => !task.completed).length;

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="min-vh-100 d-flex flex-column bg-dark text-light">
      <NavBar />

      <main className="flex-grow-1 d-flex align-items-center py-5" id="tasks">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={10} lg={8}>
              <Card className="bg-dark text-light border border-secondary shadow-lg rounded-4">
                <Card.Body className="p-4 p-md-5">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div>
                      <p className="text-uppercase text-secondary small mb-1">
                        Personal workspace
                      </p>

                      <Card.Title as="h1" className="h2 mb-1">
                        My Tasks
                      </Card.Title>

                      <Card.Text className="text-secondary mb-0">
                        Stay focused and get things done.
                      </Card.Text>
                    </div>

                    <Badge bg="primary" pill className="px-3 py-2">
                      {pendingTasks} pending
                    </Badge>
                  </div>

                  <TaskInput />
                  <TaskList />
                  <TaskStats />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
