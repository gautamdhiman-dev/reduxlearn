import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice";
import { Form ,Row, Col, Button } from "react-bootstrap";

export const TaskInput = () => {
  const [todotext, setTodotext] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (todotext.trim() !== "") {
      dispatch(addTask(todotext));
      setTodotext("");
    }
    else{
      alert('please enter a task')
    }
  };

  return (
    <>
      <Form onSubmit={handleSubmit} className="mb-4">
        <Row className="g-2">
        <Col  md={9} xs={12}>
        <Form.Control
          type="text"
          name="input"
          value={todotext}
          onChange={(e) => setTodotext(e.target.value)}
          placeholder="What needs to be done?"
          className="task-input form-control-lg"
        />
        </Col>
        <Col md={3} xs={12}>
          <Button type="submit" className="w-100 h-100 fw-semibold">+ add task</Button>
        </Col>
        
      
        </Row>
      
    </Form>
    </>
  );
};
