import "./container.css";
import Opinion from "../Opinion/Opinion";
import opinions from "../../data/opinions";

export default function Container() {
  return (
    <div id="opinion-container">
      {opinions.map((opinion) => (
        <Opinion key={opinion} text={opinion} />
      ))}
    </div>
  );
}
