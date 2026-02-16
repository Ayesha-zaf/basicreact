import { Link } from "react-router-dom";
import logo from "../assets/mylogo.png";

function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        {/* Logo Section */}
        <div style={styles.logoContainer}>
          <img src={logo} alt="Logo" style={styles.logo} />
          <h2 style={styles.siteName}>AZ Development Solutions</h2>
        </div>

        {/* Navigation */}
        <nav>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/about" style={styles.link}>About</Link>
          <Link to="/contact" style={styles.link}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "96%",
    backgroundColor: "Black",
    color: "white",
    padding: "15px 40px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
    
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  logo: {
    width: "40px",
    height: "50px",
  },
  siteName: {
    margin: 0,
    fontSize: "30px",
  },
  link: {
    margin: "0 10px",
    textDecoration: "none",
    color: "white",
    fontWeight: "500",
  },
};

export default Header;
