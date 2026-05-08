import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const addProduct = async () => {
    if (!name || !price || !image) return;

    await axios.post("http://localhost:5000/api/products", {
      name,
      price,
      image
    });

    setName("");
    setPrice("");
    setImage("");

    alert("Product added");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Store Admin</h1>

      <div style={styles.card}>
        <input
          style={styles.input}
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <button style={styles.button} onClick={addProduct}>
          Add Product
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: 30,
    fontFamily: "Arial",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },
  title: {
    fontSize: 30,
    marginBottom: 20
  },
  card: {
    background: "#1e293b",
    padding: 20,
    borderRadius: 10,
    maxWidth: 400
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
    border: "none"
  },
  button: {
    width: "100%",
    padding: 10,
    background: "#38bdf8",
    border: "none",
    borderRadius: 6,
    cursor: "pointer"
  }
};

export default App;