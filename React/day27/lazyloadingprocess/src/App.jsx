


import ProductSearchFilter from "./Components/ProductSearchFilter";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Profile from "./Components/Profile";
import LazyQuiz from "./Components/LazyQuiz";
import { ThemeProvider } from "./Components/ThemeContext";

const App = () => {

  return (
    <ThemeProvider>
      <Navbar />
      <Home />
      <Profile />
      <ProductSearchFilter />
      <LazyQuiz />
    </ThemeProvider>
  );
};

export default App;
