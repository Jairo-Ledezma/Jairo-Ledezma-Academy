import "./App.css";
import bodyimg from "./assets/Images/body.png";
import Header from "./components/Header/Header";
import Body from "./components/Body/Body";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />
      <div id="page-background" style={{ backgroundImage: `url(${bodyimg})` }}>
        <Body />
        <Footer />
      </div>
    </>
  );
}

export default App;
