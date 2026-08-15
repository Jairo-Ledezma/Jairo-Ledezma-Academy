import bodyimg from "../../assets/Images/body.png";
import OpinionContainer from "../Opinion-Container/OpinionContainer";
import OpinionHeader from "../OpinionHeader/OpinionHeader";
import "./body.css";

export default function Body() {
  return (
    <>
      <main id="body-section">
        <OpinionHeader />
        <OpinionContainer />
      </main>
    </>
  );
}
