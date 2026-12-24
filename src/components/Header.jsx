import { Link } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-logo">
        <img src="/logo_new.svg" alt="Portal home" />
      </Link>
      <a href="https://www.entcornell.com">entcornell.com</a>
    </header>
  );
}
