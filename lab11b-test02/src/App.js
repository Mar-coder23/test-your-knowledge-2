import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HeaderMenu from "./components/HeaderMenu";
import PhotoBrowser from "./components/PhotoBrowser";
import Home from "./components/Home";
import About from "./components/About";

function App() {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch("https://www.randyconnolly.com/funwebdev/3rd/api/travel/images.php")
      .then((res) => res.json())
      .then((data) => setPhotos(data))
      .catch((err) => console.log(err));
  }, []);

  function updatePhoto(updatedPhoto) {
    const updatedPhotos = photos.map((p) =>
      p.id === updatedPhoto.id ? updatedPhoto : p
    );
    setPhotos(updatedPhotos);
  }

  return (
    <div>
      <HeaderMenu />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/browse"
          element={<PhotoBrowser photos={photos} updatePhoto={updatePhoto} />}
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;




