import "./Footer.css";

// Computed once at load: the portal is rebuilt far more often than the year changes.
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <p>This organization is a registered student organization of Cornell University.</p>
      <p className="footer-links">
        <a href="https://hr.cornell.edu/about/workplace-rights/equal-education-and-employment">
          Equal Education and Employment
        </a>
        <a href="https://www.entcornell.com/privacy">Privacy</a>
        <a href="mailto:ent.cornell@gmail.com">ent.cornell@gmail.com</a>
      </p>
      <p>© {CURRENT_YEAR} Epsilon Nu Tau</p>
    </footer>
  );
}
