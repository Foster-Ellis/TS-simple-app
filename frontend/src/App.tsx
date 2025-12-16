import { useEffect, useState } from "react";

export function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:3001/api/hello")
      .then(res => res.json())
      .then(data => {
        setMessage(data.message);
      });
  }, []);

  return (
    <div>
      <h1>Simple React Frontend</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;

