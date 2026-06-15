import { useState } from "react";
import "./App.css";

function App() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(15);

  const tips = [5, 10, 15, 20, 25];

  function tipCalculator(tipRate) {
    return function (bill) {
      return bill * (tipRate / 100);
    };
  }

  const calculateTip = tipCalculator(tipPercentage);

  const tipAmount = billAmount
    ? calculateTip(Number(billAmount))
    : 0;

  const totalAmount =
    Number(billAmount || 0) + tipAmount;

  const handleReset = () => {
    setBillAmount("");
    setTipPercentage(15);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl">

        <h1 className="text-3xl font-bold text-center mb-6">
          Tip Calculator
        </h1>

        <div>
          <label className="block mb-2 font-medium">
            Bill Amount
          </label>

          <input
            type="number"
            placeholder="Enter bill amount"
            value={billAmount}
            onChange={(e) => setBillAmount(e.target.value)}
            className="w-full border border-slate-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="mt-6">
          <h2 className="font-medium mb-3">
            Select Tip Percentage
          </h2>

          <div className="grid grid-cols-5 gap-2">
            {tips.map((tip) => (
              <button
                key={tip}
                onClick={() => setTipPercentage(tip)}
                className={`p-3 rounded-xl font-semibold transition-all ${
                  tipPercentage === tip
                    ? "bg-green-500 text-white scale-105"
                    : "bg-slate-200 hover:bg-slate-300"
                }`}
              >
                {tip}%
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 text-center text-slate-600">
          Selected Tip: {tipPercentage}%
        </div>

        <div className="mt-6 space-y-4">

          <div className="bg-slate-100 p-4 rounded-xl">
            <p className="text-sm text-slate-500">
              Tip Amount
            </p>

            <p className="text-2xl font-bold">
              ₹{tipAmount.toFixed(2)}
            </p>
          </div>

          <div className="bg-green-100 p-4 rounded-xl">
            <p className="text-sm text-slate-500">
              Total Amount
            </p>

            <p className="text-3xl font-bold text-green-700">
              ₹{totalAmount.toFixed(2)}
            </p>
          </div>
        </div>

  
        <button
          onClick={handleReset}
          className="w-full mt-6 bg-slate-900 text-white p-4 rounded-xl hover:bg-slate-800 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;