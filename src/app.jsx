import { useEffect, useState } from "preact/hooks";
import "./index.css";
import { MobileMenu } from "./components/MobileMenu";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Project";
import { Contact } from "./components/sections/Contact";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.location.pathname === "/") {
      window.history.replaceState({}, "", "/abdullah");
    }
  }, []);

  return <><Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main><Home /><About /><Projects /><Contact /></main></>;
}

export default App;
