import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>My Website</h1>
      <nav style={styles.nav}>
        <Link to="/"><button style={styles.button}>Home</button></Link>
        <Link to="/about"><button style={styles.button}>About</button></Link>
        <Link to="/contact"><button style={styles.button}>Contact</button></Link>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    textAlign: "center",
    backgroundColor: "Grey",
    color: "white",
    padding: "20px",
  },
  title: { margin: 0, fontSize: "36px" },
  nav: { marginTop: "15px" },
  button: {
    margin: "0 10px",
    padding: "10px 20px",
    fontSize: "16px",
    cursor: "pointer",
    border: "none",
    borderRadius: "5px",
    color: "#000",
  },
};

export default Header;
