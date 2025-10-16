import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import 


const App = () => {
  function Home() {
    return <h1>Home Page</h1>;
  }
  function About() {
    return <h1>About Page</h1>;
  }
  function Contact() {
    return <h1>Contact Page</h1>;
  }
  function Login() {
    return <h1>Login Page</h1>;
  }
  function Kluniversity() {
    return <a href="https://www.kluniversity.in/">kluniversity</a>;
  }

  return (
    <BrowserRouter>
      <>
        <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
          <Link to="/login">login</Link>
          <Link to="/Kluniversity.in"><Kluniversity></Kluniversity></Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<h1>Contact Page</h1>} />
          <Route path="/login" element={<Login />} />
          <Route path="/Kluniversity" element={<h1>kluniversity</h1>} />
        </Routes>
      </>
    </BrowserRouter>
  );
};

export default App;
