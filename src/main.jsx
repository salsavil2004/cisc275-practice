import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div>
      <h1>Hello, CISC 275!</h1>
      <p>Currently, I am working on this alone as practice until my class situation is resolved.</p>
      <p>Team Member: Salsavil Chowdhury (github user: salsavil2004)</p>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<App />);