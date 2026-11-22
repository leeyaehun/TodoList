import Button from "./Button";
import React from "react";
import { nanoid } from "nanoid";
import ListItem from "./ListItem";

export default function ListForm() {
  const [tasks, setTasks] = React.useState([]);
  //waitting for finish(handler)
  function addTask() {
    const newTask = {
      title: "new task",
      id: nanoid(),
    };
    setTasks((prev) => {
      return [...prev, newTask];
    });
  }

  function deleteHandler(id) {
    setTasks((prev) => prev.filter((obj) => obj.id !== id));
  }

  const taskListItems = tasks.map((obj) => {
    return (
      <ListItem
        title={obj.title}
        key={obj.id}
        id={obj.id}
        deleteHandler={deleteHandler}
      ></ListItem>
    );
  });
  return (
    <>
      <h2> what do you wanna do today?</h2>
      <ul className="task-list">{taskListItems}</ul>
      <Button name="add" handler={addTask}></Button>
    </>
  );
}
