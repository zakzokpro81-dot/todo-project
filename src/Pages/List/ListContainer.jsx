import { useState } from "react";
import { TaskContainer } from "./TaskContainer";
import { ListFooter } from "./ListFooter";
import "./ListContainer.css";
import { ListHeader } from "./ListHeader";
import { DeleteConfirm } from "./DeleteConfirm";

export function ListContainer({ id, onDelete }) {
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");
  const [tasks, setTasks] = useState([]);
  const [confirm, setConfirm] = useState(false);

  function deletConfirm() {
    setConfirm((prev) => !prev);
    console.log("Hello");
  }

  return (
    <div className="list-container">
      <ListHeader
        tasks={tasks}
        onDelete={() => onDelete(id)}
        deletConfirm={deletConfirm}
      />
      <div className="task-container">
        {" "}
        {confirm === false && (
          <TaskContainer tasks={tasks} setTasks={setTasks} />
        )}
        {confirm === true && (
          <DeleteConfirm
            onDelete={() => onDelete(id)}
            deletConfirm={deletConfirm}
          />
        )}
      </div>
      <ListFooter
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
