import { Route, Routes } from "react-router";
import StaticData from "./components/StaticData";
import Home from "./components/Home";
import Blog from "./components/Blog";
import Article from "./components/Article";
import About from "./components/About";
import Newsletter from "./components/Newsletter";

function App() {
  return (
    <>
      <Routes>
        <Route element={<StaticData />}>
          <Route index element={<Home />} />

          <Route path="/blog">
            <Route index element={<Blog />} />
            <Route path=":title" element={<Article />} />
          </Route>

          <Route path="/about" element={<About />} />
          <Route path="/newsletter" element={<Newsletter />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
