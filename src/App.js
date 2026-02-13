import React, { useState } from "react";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: "50%", left: "60%" });

  const moveNoButton = () => {
    const randomTop = Math.random() * 80;
    const randomLeft = Math.random() * 80;

    setNoPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`
    });
  };

  return (
    <div className="container">
      <div className="hearts"></div>

      {!accepted ? (
        <>
          <h1>Hello my dear Ammu❤️</h1>
          <h2>Will you be my Valentine?</h2>

          <button className="yesBtn" onClick={() => setAccepted(true)}>
            Yes 💖
          </button>

          <button
            className="noBtn"
            style={{ top: noPosition.top, left: noPosition.left }}
            onMouseEnter={moveNoButton}
          >
            No 🙈
          </button>
        </>
      ) : (
        <div className="loveMessage">
          <h1>Yayyyy!!! You are already my valentine💕</h1>
          <p>

            You are the <strong>love</strong> of my <strong>Life</strong> 💘 <br />
            You are my<strong> Universe</strong>  <br />
            <strong>Love you my dear Kutta💜</strong> 
          </p>

          <p className="codeLove">
            {`"Hello my dear nivethan. Your are always only Mine❤️. I need this till the end of our life"`}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/
