import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App(props) {
 
  //HOOKES
let [counter,set]=useState(15);

//counter :->varible
//  set:->function for update variable value in UI
 
   const add= () => {

  // console.log("clicked",counter);
   if(counter==20){
    return ;
   }
   set(counter+1);
   }
   const remove=()=>{
if(counter==0){
  return ;
}
    set(counter-1);
   }

  return (
    <>
    <h1>hello</h1>
    <h1>am vansh saini</h1>
    <button onClick={add}>add value</button>
    <br/>
    <button onClick={remove}>remove value</button>
    <p>footer:{counter}</p>
    </>
  )
}
export default App;