
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Profile = () => {

  const { theme } = useContext(ThemeContext);

  return (
    <div className={`p-10 ${
      theme === "dark"
        ? "bg-gray-800 text-white"
        : "bg-white text-black"
    }`}>

      <h1 className="text-2xl font-bold">
        Profile Page
      </h1>

      <p>Welcome to Profile Page</p>

    </div>
  );
};

export default Profile;
