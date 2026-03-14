import { useState, useEffect } from "react";

function App() {
  const [dark, setDark] = useState(
    ()=>{ return localStorage.getItem("theme") === "dark"}
  );

  const handleDarkToggle = () => {
    setDark((prev) => !prev); 
  };

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light")
    }
  }, [dark]); 

  return (
    <div className="min-h-screen w-full transition-colors duration-300 bg-white text-black dark:bg-gray-900 dark:text-white">
      <div className="flex justify-center items-center h-screen">
        <button
          className="px-6 py-3 rounded bg-gray-800 text-white dark:bg-white dark:text-black shadow"
          onClick={handleDarkToggle} 
        >
          Toggle Theme
        </button>
      </div>
    </div>
  );
}

export default App;
