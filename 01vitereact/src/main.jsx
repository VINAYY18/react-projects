import React from "react";
import ReactDOM from "react-dom/client";

function MyApp() {
  return (
    <div>
      <h1>Welcome To My React App 🚀</h1>
    </div>
  );
}

export default MyApp;

ReactDOM.createRoot(document.getElementById("root")).render(
  
  
  <React.StrictMode>
    <MyApp />
  </React.StrictMode>
);