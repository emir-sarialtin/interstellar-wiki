import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Gargantua from "./pages/Gargantua";
import Cast from "./pages/Cast";
import PersonDetail from "./pages/PersonDetail";
import Films from "./pages/Films";
import FilmDetail from "./pages/FilmDetail";
import Countries from "./pages/Countries";
import CountryDetail from "./pages/CountryDetail";
import Gallery from "./pages/Gallery";
import Tesseract from "./pages/Tesseract";
import NotFound from "./pages/NotFound";

// Each planet of the Gargantua system is one section of the wiki
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gargantua" element={<Gargantua />} />
        <Route path="/cast" element={<Cast />} />
        <Route path="/people/:id" element={<PersonDetail />} />
        <Route path="/films" element={<Films />} />
        <Route path="/films/:id" element={<FilmDetail />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/countries/:code" element={<CountryDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/tesseract" element={<Tesseract />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
