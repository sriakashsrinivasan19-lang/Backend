
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Navbar = () => {

  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className={`p-4 flex justify-between ${
      theme === "dark"
        ? "bg-gray-900 text-white"
        : "bg-blue-500 text-white"
    }`}>

      <h1 className="font-bold text-xl">
        My Website
      </h1>

      <button
        onClick={() =>
          setTheme(theme === "light" ? "dark" : "light")
        }
        className="bg-white text-black px-4 py-2 rounded"
      >
        {theme === "light" ? "Dark Mode" : "Light Mode"}
      </button>

    </div>
  );
};

export default Navbar;
