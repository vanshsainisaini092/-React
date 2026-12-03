import { useState, useCallback, useEffect, useRef } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'


function App() {
  const [length, setlength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setchar] = useState(false);
  const [password, setpassword] = useState();

  //useRef hook
  const passwordRef = useRef(null)

  const passwordGenerater = useCallback(() => {

    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    let pass = "";
    if (numberAllowed) str += "0123456789"
    if (numberAllowed) str += "@#$%^&%#@"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char);
    }

    setpassword(pass);
  }, [length, numberAllowed, charAllowed, setpassword]);

  useEffect(() => {
    passwordGenerater();
  }, [length, numberAllowed, charAllowed, passwordGenerater]);

  const copypassword = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,5);
    window.navigator.clipboard.writeText(password);
  }, [password])

  return (
    <>

      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700">
        <h6 className="text-4xl text-center text-white leading-normal text-sm">
          Password Generator
        </h6>
        <div className=" flex shadow  rounded-lg overflow-hidden mb-4">

          <input type="text"

            value={password}
            className="outline-none w-full py-1 px-3 bg-gray-800 placeholder-gray-400"
            placeholder='password'
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copypassword}
            className="outline-non bg-blue-700 text-white px-1 py-1 shrink-0 ">copy </button>
        </div>
        <div className=" flex text-sm gap-x-2">
          <div className=" flex item-center gap-x-1">
            <input type="range"
              min={6}
              max={100}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setlength(e.target.value) }}
            />
            <lable>length:{length}</lable>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setnumberAllowed((prev) => !prev);
              }}

            />
            <lable htmlFor="numberInput">Number</lable>
          </div>
          <div className=" flex item-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              onChange={() => {
                setchar((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">Character</label>
          </div>
        </div>
      </div>
    </>
  )
}
export default App
