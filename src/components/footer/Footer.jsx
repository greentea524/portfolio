import React, { useContext } from "react";
import "./Footer.scss";
// import { Fade } from "react-awesome-reveal";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
  const { isDark } = useContext(StyleContext);
  return (
    <footer className="footer-div">
      <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
        {emoji("Made with ❤️ by DeveloperFolio Team")}
      </p>
      <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
        Theme by{" "}
        <a href="https://github.com/saadpasta/developerFolio">developerFolio</a>
      </p>
    </footer>
  );
}
