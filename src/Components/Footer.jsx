function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 AZ Development Solutions | All rights are reserved </p>
    </footer>
  );
}

const styles = {
  footer: {
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    textAlign: "center",
    backgroundColor: "Black",
    color: "white",
    padding: "15px",
  },
};

export default Footer;
