import { useState } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [password, setPassword] = useState('')
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)

  //  generate password
  const generatePassword = () => {
    let str = "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz"
    
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+~`|}{[];:<>?,./-="

    let pass = ""

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length)
      pass += str.charAt(index)
    }

    setPassword(pass)
  }

  //  copy inclipboard
  const copyPassword = () => {
    navigator.clipboard.writeText(password)
    alert("Password copied!")
  }

  return (
    <div className="w-full h-screen bg-gray-900 flex flex-col items-center justify-center text-white">

      <h1 className="text-3xl font-bold mb-6">Password Generator 🔐</h1>

      <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-80">

        {/* password output */}  
        <div className="flex mb-4">
          <input
            type="text"
            value={password}
            readOnly
            className="w-full p-2 rounded-l bg-gray-700 outline-none"
          />
          <button
            onClick={copyPassword}
            className="bg-green-500 px-3 rounded-r"
          >
            Copy
          </button>
        </div>

        {/* slider */}
        <div className="mb-4">
          <label className="block mb-1">Length: {length}</label>
          <input
            type="range"
            min="8"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full"
          />
        </div>

        {/* checkboxes */}
        <div className="flex justify-between mb-4">
          <label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed(!numberAllowed)}
            />
            <span className="ml-2">Numbers</span>
          </label>

          <label>
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed(!charAllowed)}
            />
            <span className="ml-2">Symbols</span>
          </label>
        </div>

        {/* generate button */}
        <button
          onClick={generatePassword}
          className="w-full bg-blue-500 p-2 rounded hover:bg-blue-600 transition"
        >
          Generate Password
        </button>

      </div>
    </div>
  )
}

export default App