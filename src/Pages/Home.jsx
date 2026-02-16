function Home() {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay}>
        <h1 style={styles.heading}>Welcome to AZ Development Solutions</h1>
        <p style={styles.text}>
          We build modern and responsive web applications using different technology stacks.
         Build and Grow with us!
        </p>
        <button style={styles.button}>Get Started</button>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    height: "90vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "10px",
    textAlign: "center",
    color: "white",
    maxWidth: "600px",
  },
  heading: {
    fontSize: "48px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "18px",
    marginBottom: "25px",
  },
  button: {
    padding: "12px 25px",
    fontSize: "16px",
    backgroundColor: "#38bdf8",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    color: "white",
  },
};

export default Home;
