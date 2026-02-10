import React, { useState } from "react";
import { Button, Card, Container, ProgressBar } from "react-bootstrap";
import { FaPlus, FaMinus, FaRedo } from "react-icons/fa";

const Counter = () => {
  const DEFAULT = 0;
  const MAX = 20; // maximum limit
  const MIN = 0;

  const [count, setCount] = useState(DEFAULT);

  const increase = () => {
    if (count < MAX) setCount(count + 1);
  };

  const decrease = () => {
    if (count > MIN) setCount(count - 1);
  };

  const reset = () => {
    setCount(DEFAULT);
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "22rem", textAlign: "center" }} className="p-4 shadow">
        <h3 className="mb-3">Factory Smart Counter</h3>

        {/* Count Display */}
        <h1
          className={`my-3 ${
            count === MAX ? "text-success" : count === MIN ? "text-danger" : ""
          }`}
        >
          {count}
        </h1>

        {/* Progress Bar */}
        <ProgressBar
          now={(count / MAX) * 100}
          label={`${count}/${MAX}`}
          className="my-3"
          animated
          striped
        />

        {/* Buttons */}
        <div className="d-flex justify-content-between mb-3">
          <Button variant="primary" onClick={increase} disabled={count >= MAX}>
            <FaPlus /> Increase
          </Button>
          <Button variant="warning" onClick={decrease} disabled={count <= MIN}>
            <FaMinus /> Decrease
          </Button>
        </div>

        <Button variant="danger" onClick={reset} className="w-100">
          <FaRedo /> Reset
        </Button>

        <p className="mt-2 text-muted">
          Max: {MAX}, Min: {MIN}
        </p>
      </Card>
    </Container>
  );
};

export default Counter;
