import { useEffect, useRef, useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(6);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [specialCharAllowed, setSpecialCharAllowed] = useState(false);

  // Popup state
  const [copied, setCopied] = useState(false);

  const passwordRef = useRef(null);

  // Copy Password
  const copyPassword = () => {
    passwordRef.current.select();

    window.navigator.clipboard.writeText(password);

    // Show popup
    setCopied(true);

    // Hide popup after 2 sec
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  // Generate Password
  const generatePassword = () => {
    let letters =
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    let numbers = "1234567890";
    let specialChars = "!@#$%^&*";

    let chars = letters;
    let pass = "";

    // Force at least one number
    if (numberAllowed) {
      pass += numbers[Math.floor(Math.random() * numbers.length)];
      chars += numbers;
    }

    // Force at least one special character
    if (specialCharAllowed) {
      pass +=
        specialChars[
          Math.floor(Math.random() * specialChars.length)
        ];

      chars += specialChars;
    }

    // Fill remaining password
    while (pass.length < length) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }

    // Shuffle password
    pass = pass
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    setPassword(pass);
  };

  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, specialCharAllowed]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 flex items-center justify-center px-4 py-8 relative">

      {/* Popup */}
      {copied && (
        <div className="absolute top-6 right-6 bg-green-500 text-white px-5 py-3 rounded-xl shadow-xl animate-bounce">
          Password Copied!
        </div>
      )}

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 md:p-8">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Password Generator
          </h1>

          <p className="text-gray-300 mt-2 text-sm md:text-base">
            Generate strong and secure passwords instantly
          </p>
        </div>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">

          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            placeholder="Generated Password"
            className="flex-1 px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
          />

          <button
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-300 text-white font-semibold shadow-lg cursor-pointer"
            onClick={copyPassword}
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="space-y-6">

          {/* Range */}
          <div>
            <div className="flex items-center justify-between mb-2">

              <label className="text-white font-medium">
                Password Length
              </label>

              <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                {length}
              </span>
            </div>

            <input
              type="range"
              min="6"
              max="100"
              value={length}
              className="w-full accent-blue-500 cursor-pointer"
              onChange={(e) => {
                setLength(Number(e.target.value));
              }}
            />
          </div>

          {/* Checkboxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Numbers */}
            <label className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/10 cursor-pointer hover:bg-white/20 transition">

              <input
                type="checkbox"
                className="w-5 h-5 accent-blue-600 cursor-pointer"
                checked={numberAllowed}
                onChange={(e) => {
                  setNumberAllowed(e.target.checked);
                }}
              />

              <span className="text-white font-medium">
                Include Numbers
              </span>
            </label>

            {/* Special Characters */}
            <label className="flex items-center gap-3 bg-white/10 p-4 rounded-xl border border-white/10 cursor-pointer hover:bg-white/20 transition">

              <input
                type="checkbox"
                checked={specialCharAllowed}
                className="w-5 h-5 accent-pink-500 cursor-pointer"
                onChange={(e) => {
                  setSpecialCharAllowed(e.target.checked);
                }}
              />

              <span className="text-white font-medium">
                Special Characters
              </span>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Built with React + Tailwind CSS
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;