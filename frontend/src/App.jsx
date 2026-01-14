import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

const [cart, setCart] = useState(() => {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
});

const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

const addToCart = (product) => {
  const cartProduct = {
    id: product.id,
    name: product.name ?? product.title ?? "Producto",
    price: Number(product.price) ?? 0,
  };

  const removeFromCart = (id) => {
  setCart((prevCart) =>
    prevCart.filter((item) => item.id !== id)
  );
};

  const existing = cart.find(
    (item) => item.id === cartProduct.id
  );

  if (existing) {
    setCart(
      cart.map((item) =>
        item.id === cartProduct.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else {
    setCart([
      ...cart,
      { ...cartProduct, quantity: 1 },
    ]);
  }
};

const saveCart = () => {
  fetch("http://127.0.0.1:8000/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cart),
  })
    .then((res) => res.json())
    .then((data) => {
  alert("Carrito guardado correctamente");
});
};

 return (
  <div>
    <h1>Mini Ecommerce</h1>

    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} - ${p.price}
          <button
            onClick={() => addToCart(p)}
            style={{ marginLeft: "10px" }}
          >
            Agregar
          </button>
        </li>
      ))}
    </ul>

<h2>Carrito</h2>

<ul>
  {cart.map((item) => (
    <li key={item.id}>
      {item.name} - ${item.price} x {item.quantity}
      <button
        onClick={() => removeFromCart(item.id)}
        style={{ marginLeft: "10px" }}
      >
        ❌
      </button>
    </li>
  ))}
</ul>
<h3>Total: ${total}</h3>
<button onClick={saveCart}>
  Guardar carrito
</button>

  </div>
);
}

export default App;