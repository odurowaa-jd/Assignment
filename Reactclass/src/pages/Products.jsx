// // Contact.jsx
// function Contact() {
//   return <h1>Contact Page</h1>;
// }

// export default Contact;

// import { useEffect, useState } from "react";

// function Products() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(data => setProducts(data));
//   }, []);

//   return (
//     <div>
//       <h1>Products</h1>

//       {products.map(product => (
//         <p key={product.id}>{product.title}</p>
//       ))}
//     </div>
//   );
// }

// export default Products;


import { useEffect, useState } from "react";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h1>Products</h1>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map(product => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "200px",
              borderRadius: "10px"
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100px", height: "100px", objectFit: "contain" }}
            />

            <h3 style={{ fontSize: "14px" }}>{product.title}</h3>

            <p>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;