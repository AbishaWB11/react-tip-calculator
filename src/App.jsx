import { useState } from "react";
import "./App.css";
import { Wallet } from "lucide-react";

function App() {
  const [billAmount, setBillAmount] = useState("");
  const [tipPercentage, setTipPercentage] = useState(15);
  const [people, setPeople] = useState(2);

  const tips = [5, 10, 15, 20, 25];

  function tipCalculator(tipRate) {
    return function (bill) {
      return bill * (tipRate / 100);
    };
  }

  const calculateTip = tipCalculator(tipPercentage);

  const bill = Number(billAmount || 0);

  const tipAmount = bill ? calculateTip(bill) : 0;
  const totalAmount = bill + tipAmount;

  const perPerson =
    people > 0 ? totalAmount / people : 0;

  const handleReset = () => {
    setBillAmount("");
    setTipPercentage(15);
    setPeople(2);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] flex items-center justify-center p-6">

      <div className="w-full max-w-sm bg-white rounded-[36px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] p-6">

        {/* Header */}

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Tip Calculator
          </h1>
        </div>

   <div className="mb-6">
  <label className="block text-sm font-medium text-slate-500 mb-2">
    Bill Amount
  </label>

  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center">
    <input
      type="number"
      placeholder="0.00"
      value={billAmount}
      onChange={(e) => setBillAmount(e.target.value)}
      className="w-full bg-transparent text-3xl font-bold outline-none mt-2"
    />

  </div>
</div>

        {/* Tip Buttons */}

        <div className="mb-6">

          <p className="text-sm text-slate-500 mb-3">
            Select Tip
          </p>

          <div className="flex flex-wrap gap-2">

            {tips.map((tip) => (
              <button
                key={tip}
                onClick={() => setTipPercentage(tip)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  tipPercentage === tip
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tip}%
              </button>
            ))}
          </div>
        </div>

        {/* Split Bill */}

        <div className="mb-8">

          <label className="text-sm text-slate-500">
            Split Between
          </label>

          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) =>
              setPeople(Number(e.target.value))
            }
            className="w-full mt-2 bg-slate-50 rounded-2xl p-4 text-xl font-semibold border border-slate-200 outline-none"
          />
        </div>

        {/* Results Card */}

        <div className="bg-slate-900 rounded-3xl p-5 text-white">

          <div className="flex justify-between items-center mb-5">
            <div>
              <p className="text-slate-400 text-sm">
                Tip Amount
              </p>

              <h3 className="text-xl font-bold">
                ₹{tipAmount.toFixed(2)}
              </h3>
            </div>

            <div className="text-right">
              <p className="text-slate-400 text-sm">
                Tip
              </p>

              <h3 className="text-xl font-bold">
                {tipPercentage}%
              </h3>
            </div>
          </div>

          <div className="h-px bg-slate-700 mb-5"></div>

          <div className="flex justify-between items-center mb-5">
            <p className="text-slate-400">
              Total Bill
            </p>

            <h2 className="text-3xl font-bold">
              ₹{totalAmount.toFixed(2)}
            </h2>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-slate-400">
              Per Person
            </p>

            <h2 className="text-2xl font-bold text-emerald-400">
              ₹{perPerson.toFixed(2)}
            </h2>
          </div>
        </div>

        {/* Reset */}

        <button
          onClick={handleReset}
          className="w-full mt-5 bg-slate-100 text-slate-900 py-4 rounded-2xl font-semibold hover:bg-slate-200 transition"
        >
          Reset Calculator
        </button>

      </div>
    </div>
  );
}

export default App;