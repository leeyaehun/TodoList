export default function ListItem(props) {
  console.log(props);
  return (
    <>
      <div className="task-item">
        <li>{props.title}</li>
        <button
          className="circle-button"
          onClick={() => props.deleteHandler(props.id)}
        >
          delete
        </button>
      </div>
    </>
  );
}
