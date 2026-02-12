function Footer() {
  return (
    <footer style={styles.footer}>
      <p>--- All rights are reserved  ---</p>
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
    backgroundColor: "Grey",
    color: "white",
    padding: "15px",
  },
};

export default Footer;
