import { useState } from 'react'

function App() {
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('INR')
  const [result, setResult] = useState(0)

  const convert = async () => {
    try {
      const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)
      const data = await res.json()
      const rate = data.rates[to]
      setResult((amount * rate).toFixed(2))
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="w-full h-screen flex items-center justify-center bg-linears-to-r from-indigo-500 to-purple-600">

      <div className="bg-white p-6 rounded-xl shadow-xl w-80 text-center">

        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Currency Converter 💱
        </h1>

        {/* Amount */}
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 mb-4 border rounded outline-none"
        />

        {/* Dropdowns */}
        <div className="flex gap-2 mb-4">
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-1/2 p-2 border rounded"
          >
            <option>USD</option>
            <option>INR</option>
            <option>EUR</option>
          </select>

          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-1/2 p-2 border rounded"
          >
            <option>USD</option>
            <option>INR</option>
            <option>EUR</option>
          </select>
        </div>

        {/* Button */}
        <button
          onClick={convert}
          className="w-full bg-purple-600 text-white p-2 rounded hover:bg-purple-700 transition"
        >
          Convert
        </button>

        {/* Result */}
        <h2 className="mt-4 text-lg font-semibold text-gray-700">
          Result: {result}
        </h2>

      </div>
    </div>
  )
}

export default App