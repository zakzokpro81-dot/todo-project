import { useState } from "react";
export function TaskContainer({
  tasks,
  setTitle,
  setArea,
  title,
  area,
  setTasks,
}) {
  const [isEdit, setIsEdit] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newArea, setNewArea] = useState("");

  function taskDelite(id) {
    const newTasks = tasks.filter((task) => task.id !== id);
    setTasks(newTasks);
  }

  function taskEdit(id) {
    setIsEdit(id);
  }
  function titleChange(event) {
    setNewTitle(event.target.value);
  }
  function areaChange(event) {
    setNewArea(event.target.value);
  }

  function changeTitleArea() {
    if (newTitle.trim() === "" || newArea.trim() === "") {
      alert("no change");
      return;
    }

    const newTasks = tasks.map((task) => {
      if (task.id === isEdit) {
        return {
          ...task,
          title: newTitle,
          area: newArea,
        };
      }
      return task;
    });
    console.log(newTasks);
    setTasks(newTasks);
  }

  return (
    <>
      {tasks.map((task) => {
        return (
          <div key={task.id} className="list-middel">
            <div className="task-delet">
              <button
                onClick={() => {
                  taskEdit(task.id);
                }}
              >
                edit
              </button>
            </div>
            <div className="edit-pen">
              <button
                onClick={() => {
                  taskDelite(task.id);
                }}
              >
                delet
              </button>
            </div>
            {task.id === isEdit && (
              <>
                <div>
                  <input
                    onChange={titleChange}
                    onBlur={() => {
                      changeTitleArea();
                      setIsEdit(null);
                    }}
                  ></input>
                </div>
                <div>
                  <textarea
                    onChange={areaChange}
                    onBlur={() => {
                      changeTitleArea();
                      setIsEdit(null);
                    }}
                  ></textarea>
                </div>
              </>
            )}
            {task.id !== isEdit && (
              <>
                <div>
                  <p>{task.title}</p>
                </div>
                <div>
                  <p>{task.area}</p>
                </div>
              </>
            )}
          </div>
        );
      })}
    </>
  );
}
