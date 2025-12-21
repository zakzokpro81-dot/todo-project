import "./TaskContainer.css";
export function TaskContainer({ tasks }) {
  return (
    <>
      {tasks.map((task) => {
        return (
          <div key={task.id} className="list-middel">
            <div>
              <label>{task.title}</label>
            </div>
            <div>
              <label>{task.area}</label>
            </div>
          </div>
        );
      })}
    </>
  );
}
