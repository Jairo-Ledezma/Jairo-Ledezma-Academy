import headerBanner from "../assets/Images/header-banner.png";
import "./header.css";

export default function Header() {
  return (
    <header>
      <img id="header-img" src={headerBanner} alt="header-banner" />
      <div id="buttons">
        <button>Home</button>
        <button>Levels</button>
        <button>Practice</button>
        <button>About</button>
        <button>Contact</button>
      </div>
    </header>
  );
}
