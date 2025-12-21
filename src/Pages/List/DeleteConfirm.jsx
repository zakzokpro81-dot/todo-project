export function DeleteConfirm({ onDelete, deletConfirm }) {
  return (
    <>
      <div className="delete-container">
        <div>
          <div>Do you want delete this list? </div>
          <div>All the tasks will delete</div>
        </div>
        <div className="confirm-cancel">
          <div className="confirm" onClick={onDelete}>
            Confirm
          </div>
          <div> </div>
          <div className="cancel" onClick={deletConfirm}>
            Cancel
          </div>
        </div>
      </div>
    </>
  );
}
