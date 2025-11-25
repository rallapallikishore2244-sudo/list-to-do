import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontSize: "40px" }}>
      <h1> Live Clock</h1>
      <p>{time.toLocaleTimeString()}</p>
      <button onClick={() => alert("Live Clock App")} class="h">About</button>
       
      
    </div>
  );
}

export default App;