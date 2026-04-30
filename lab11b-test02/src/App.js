import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import HeaderMenu from "./components/HeaderMenu";
import PhotoBrowser from "./components/PhotoBrowser";
import Home from "./components/Home";
import About from "./components/About";
import FavoriteBar from "./components/FavoriteBar";

function App() {
  const [photos, setPhotos] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    fetch("/images.json")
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

  function addFavorite(photo) {
    const exists = favorites.some((fav) => fav.id === photo.id);

    if (!exists) {
      const updated = [...favorites, photo];
      console.log("ADD", updated);
      setFavorites(updated);
    }
  }

  function removeFavorite(id) {
    const updated = favorites.filter((fav) => fav.id !== id);
    console.log("REMOVE", updated);
    setFavorites(updated);
  }
  return (
    <div>
      <HeaderMenu />

      <FavoriteBar favorites={favorites} removeFavorite={removeFavorite} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/browse"
          element={
            <PhotoBrowser
              photos={photos}
              updatePhoto={updatePhoto}
              addFavorite={addFavorite}
            />
          }
        />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;