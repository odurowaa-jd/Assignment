// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

//import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App

// import Greeting from "./Welcome";

// function App() {
//   return (
//     <div>
//       <Greeting name="Jessica"/>
//       <Greeting name="John"/>
//     </div>
//   )
// }

// export default App;

// import ProductCard from "./productcard";

// function App() {
  

//   return (
//     <div>
//      <ProductCard name= "Laptop" price= "2500"/>
//      <ProductCard name= "Headphones" price= "1500"/>
//      <ProductCard name= "Keyboard" price= "500"/>
//     </div>
//   );
// }

//  export default App;

// import Header from "./components/header";
// import ProfileCard from "./components/ProfileCard";
// import Counter from "./components/Counter";

// function App() {
//   return (
//     <div>
//       <Header />

//       <div style={{ display: "grid"}}>
//         <ProfileCard
//         name=" Jessica"
//         age="23"
//         country="Ghana"
//         image="https://randomuser.me/api/portraits/women/44.jpg"
//         />
//         <Counter />

//          <ProfileCard
//         name=" Eben"
//         age="20"
//         country="Zambia"
//         image="https://randomuser.me/api/portraits/men/55.jpg"
//         />
//         <Counter />


//          <ProfileCard
//         name=" John"
//         age="33"
//         country="Guinea"
//         image="https://randomuser.me/api/portraits/men/32.jpg"
//         />
//         <Counter />


//          <ProfileCard
//         name=" Maru"
//         age="53"
//         country="Ghana"
//         image="https://randomuser.me/api/portraits/women/55.jpg"
//         />

//         <Counter />
//       </div>
//     </div>
//   );
// }

// export default App;






/ASSIGNMENT WEEK 12/

// import React from "react";
// import ProfileCard from "./components/ProfileCard";


// function App() {
//   return (
//     <div>
//       <h1>Profile Cards</h1>

//       <div style={{ display: "flex"}}>
//         <ProfileCard 
//         name="Jessica Danquah." 
//         age={20} 
//         picture="https://randomuser.me/api/portraits/women/44.jpg"
//       />

//       <ProfileCard 
//         name="Michael Benson" 
//         age={25} 
//         picture="https://randomuser.me/api/portraits/men/44.jpg"
//       />

//       <ProfileCard 
//         name="Ama Mensah." 
//         age={22} 
//         picture="https://randomuser.me/api/portraits/women/41.jpg"
//       />
//       </div>
//     </div>
//   );
// }

// export default App;

// import { useState, useEffect } from "react";

// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//    fetch("https://jsonplaceholder.typicode.com/users")
//    .then(res => res.json())
//    .then(data => setUsers(data));
//   }, []);

//   return (
//     <div>
//       <h2>Users List</h2>
//       {users.map(user => (
//         <p key={user.id}>{user.name}</p>
//       ))}
//     </div>
//   );
// }

// export default App;


// import { Routes, Route, Link } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// function App() {
//   return (
//     <div>
//       <nav>
//         <Link to="/">Home</Link> |
//         <Link to="/about">About</Link> |
//         <Link to="/contact">Contact</Link>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//       </Routes>
//     </div>
//   );
// }

// export default App;

import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/cart">Cart</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
}

export default App;