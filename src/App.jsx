import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(16);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-=[]{}|;:,.<>?";

    for (let i = 0; i < length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 p-6">
      <div className="w-full max-w-2xl shadow-xl rounded-2xl p-8 bg-gray-900 border border-gray-700">
        <h1 className="text-4xl font-bold text-center text-orange-400 mb-6">
          🔐 Password Generator
        </h1>

        {/* Password Display */}
        <div className="flex mb-6 bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="flex-1 px-4 py-3 bg-transparent text-lg text-white outline-none"
          />
          <button
            onClick={copyToClipboard}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 font-semibold"
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          {/* Length Slider */}
          <div className="flex items-center gap-4">
            <label className="text-lg text-gray-300 font-medium">
              Length: <span className="text-orange-400">{length}</span>
            </label>
            <input
              type="range"
              min={8}
              max={50}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="flex-1 accent-orange-500"
            />
          </div>

          {/* Checkbox Options */}
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-3 text-gray-300">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="w-5 h-5 accent-orange-500"
              />
              Include Numbers
            </label>
            <label className="flex items-center gap-3 text-gray-300">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="w-5 h-5 accent-orange-500"
              />
              Include Symbols
            </label>
          </div>

          {/* Generate Button */}
          <button
            onClick={passwordGenerator}
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 rounded-lg text-white font-semibold text-lg transition"
          >
            Generate New Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
