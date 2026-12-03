import { useState } from "react";
import "./App.css";
import Card from "./Components/Card";

function App() {
  const [count, setCount] = useState(0);

  let myobj={
    username:"vansh saini",
    age:21,
  }
  let newarr=[1,2,4,5];
  return (
    <>
      <h1 className="bg-green-500 text-black text-4xl p-4">
        Hi Taliviend
      </h1>

      <Card username="vansh" btn="click me"/>
      <Card username="saini"/>
    </>
  );
}

export default App;