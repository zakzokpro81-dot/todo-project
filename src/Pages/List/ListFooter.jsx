import { useState } from "react";
export function ListFooter({
  setTasks,
  tasks,
  setTitle,
  setArea,
  title,
  area,
}) {
  const [noTask, setNoTask] = useState("");
  const [isInputOn, setIsInputOn] = useState(false);

  function titleChange(event) {
    setTitle(event.target.value);
  }
  function areaChange(event) {
    setArea(event.target.value);
  }
  function tasksChange() {
    setIsInputOn((prev) => !prev);

    if (title === "") {
      setNoTask("There are no Title");
    } else {
      const newTasks = [
        ...tasks,
        { id: crypto.randomUUID(), title: title, area: area },
      ];
      setTasks(newTasks);
      setTitle("");
      setArea("");
      setNoTask("");
    }
  }

  return (
    <>
      <div className="list-bottom">
        {isInputOn && (
          <div>
            <div>{noTask}</div>
            <div className="input-title">
              <input
                placeholder="Title"
                onChange={titleChange}
                value={title}
              ></input>
            </div>
            <div className="input-desception">
              <textarea
                placeholder="Descreption"
                onChange={areaChange}
                value={area}
              ></textarea>
            </div>
          </div>
        )}
        <div className="add-task-btn" onClick={tasksChange}>
          <div className="plus"> +</div>
          Add Task
        </div>
      </div>
    </>
  );
}
