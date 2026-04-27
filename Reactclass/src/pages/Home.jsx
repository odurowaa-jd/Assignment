 // Home.jsx
// function Home() {
//   return <h1>Home Page</h1>;
// }

// export default Home;

import { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Welcome to my App 🎉</h1>
      <p>Button clicked {count} times</p>

      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}

export default Home;