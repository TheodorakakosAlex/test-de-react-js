import type { MouseEvent } from "react";

function ListGroup() {
  let items = ["3DS", "Wii", "Switch", "Wii U", "GameCube", "N64"];

  const getMessage = () => {
    return items.length == 0 && <p>No item found</p>;
  };

  // event handler
  const handleCLick = (event: MouseEvent) => console.log(event);

  return (
    <>
      <h1>List</h1>
      {getMessage()}
      <ul className="list-group">
        {items.map((item, index) => (
          <li key={item} className="list-group-item" onClick={handleCLick}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
