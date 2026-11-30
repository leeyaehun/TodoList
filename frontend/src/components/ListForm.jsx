import React from "react";
import { nanoid } from "nanoid";
import ListItem from "./ListItem";

export default function ListForm() {
  const [tasks, setTasks] = React.useState([]);
  //waitting for finish(handler)
  function addTask() {
    const taskEl = document.getElementById("task-name");
    if (taskEl.value === "") {
      return;
    }
    const newTask = {
      title: taskEl.value,
      id: nanoid(),
    };
    //clear input
    taskEl.value = "";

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
      <div className="flex gap-m margin-vertical-xl">
        <label htmlFor="task-name">task: </label>
        <input id="task-name"></input>
      </div>
      <ul className="task-list">{taskListItems}</ul>
      <button className="circle-button" onClick={addTask}>
        add
      </button>
    </>
  );
}
