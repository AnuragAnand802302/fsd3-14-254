// import BookList from "./components/BookList";

import { useState } from "react";


export default function App() {
  const [counter, setCounter] = useState(10);
  // let counter = 1;
  function handleClick (){
    // counter++;
    setCounter(counter+1);
    console.log('Counter: ', counter);
  }
  return (
    <>
        <h1>HELLO REACT</h1>
        {/* <BookList /> */}
        <h2>Counter: {counter}</h2>
        <button onClick={handleClick}>Click me</button>
    </>
  );
}

