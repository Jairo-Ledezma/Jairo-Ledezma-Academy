import bodyimg from "../../assets/Images/body.png";
import Opinion from "../Opinion/Opinion";
import "./body.css";

export default function Body() {
  return (
    <>
      <main id="body-section" style={{ backgroundImage: `url(${bodyimg})` }}>
        <div id="opinion-container">
          <Opinion />
          <Opinion />
          <Opinion />
          <Opinion />
          <Opinion />
          <Opinion />
        </div>
      </main>
    </>
  );
}
