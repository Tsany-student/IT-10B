
import './App.css'


function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2025 Website Saya. All Rights Reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#4C1D95", // ungu lebih gelap
    color: "white",
    textAlign: "center",
    padding: "15px",
  },
};

export default Footer;

