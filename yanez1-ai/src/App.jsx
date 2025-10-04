import { MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [theme, setTheme] = useState("light");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(text);
    setText("");
  };

  const handleThemeChange = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div
      className={`h-screen w-full flex flex-col justify-center items-center transition-colors duration-500 ${
        theme === "light" ? "bg-white text-black" : "bg-gray-900 text-white"
      }`}
    >
      <div
        className={`p-8 rounded-md shadow-md gap-2 flex flex-col ${
          theme === "light" ? "bg-gray-100" : "bg-gray-800"
        }`}
      >
        <p className="text-lg font-semibold mb-2">{text}</p>
        <input
          value={text}
          onChange={handleChange}
          className="border-2 border-gray-400 rounded px-2 py-1 text-black"
        />
        <button
          onClick={handleSubmit}
          className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition"
        >
          Submit
        </button>

        <button
          onClick={handleThemeChange}
          className="mt-2 flex items-center justify-center p-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          {theme === "light" ? <MoonIcon /> : <SunIcon />}
        </button>
      </div>
    </div>
  );
}
