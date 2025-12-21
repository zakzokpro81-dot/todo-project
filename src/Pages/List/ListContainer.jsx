import { useState } from "react";
import { TaskContainer } from "./TaskContainer";
import { ListBottom } from "./ListBottom";
import "./ListContainer.css";
import { ListHeader } from "./ListHeader";

export function ListContainer() {
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");

  const [tasks, setTasks] = useState([]);

  return (
    <div className="list-container">
      <ListHeader tasks={tasks} />
      <TaskContainer tasks={tasks} setTasks={setTasks} />
      <ListBottom
        setTasks={setTasks}
        tasks={tasks}
        setTitle={setTitle}
        setArea={setArea}
        title={title}
        area={area}
      />
    </div>
  );
}
