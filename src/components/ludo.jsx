import React, { useState } from "react";


export default function App() {
  const [accountNumber, setAccountNumber] = useState("");

  const generateAccount = () => {
    const number = Math.floor(1000000000 + Math.random() * 9000000000);
    setAccountNumber(number);
  };

  return (
    <div className="appContainer">
      <div className="card">
        <h1 className="title">Random Account Number Generator</h1>

        <button onClick={generateAccount} className="btn">
          Generate
        </button>
 
        {accountNumber && (
          <div className="result">
          <p className="label">Account Number</p>
          <p className="accountNumber">{accountNumber}</p>
        </div>
        )}
        
      </div>
    </div>
    );
}

