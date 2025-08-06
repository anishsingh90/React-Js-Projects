import React from "react";
import MetaMaskConnect from "./components/MetamaskConnect";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Counter with MeataMask</h1>
        <MetaMaskConnect />
        <Counter />
      </header>
    </div>
  );
}

export default App;
