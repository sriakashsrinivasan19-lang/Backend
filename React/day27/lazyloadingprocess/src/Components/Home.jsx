
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Home = () => {

  const { theme } = useContext(ThemeContext);

  return (
    <div className={`p-10 ${
      theme === "dark"
        ? "bg-gray-800 text-white"
        : "bg-white text-black"
    }`}>

      <h1 className="text-2xl font-bold">
        Home Page
      </h1>

      <p>Welcome to Home Page</p>

    </div>
  );
};

export default Home;
