import { Routes, Route } from "react-router-dom"
import NavBar from "./components/NavBar" 
import Home from "./pages/Home"
import Categories from "./pages/Categories"
import Tags from "./pages/Tags"
import Articles from "./pages/Articles"
import En from "./pages/En"
import Footer from "./components/Footer"
import SignUp from "./components/SignUp"
import Login from "./components/Login"




function App() {
  return (
    <>
      <div>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" exact element={<Categories />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/en" element={<En />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/*" element={<NotFound />} /> */}
        </Routes>
        <Footer />

      </div> 
      {/* <Section1/>
        <Section2/>
        <Section3/>
        <Section4 heading1={'Latest from the Blog'}/>
        <Section4 heading1={'Explore by Topic'}/>
        <Section4 heading1={'Latest in Web Engineering'}/>
        <Section4 heading1={'Latest in AI & Innovation'}/>
        <Section5/> */}
    </>
  );
}

export default App;
