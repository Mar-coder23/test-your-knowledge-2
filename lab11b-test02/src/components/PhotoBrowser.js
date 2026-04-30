import { useState } from "react";
import styled from "styled-components";
import PhotoList from "./PhotoList";
import EditPhotoForm from "./EditPhotoForm";

const BrowserContainer = styled.main`
  background: #0b6f6a;
  padding: 12px;
  display: flex;
  gap: 20px;
`;

function PhotoBrowser({ photos, updatePhoto, addFavorite }) {
  const [currentPhoto, setCurrentPhoto] = useState(null);

  function showImageDetails(photo) {
    setCurrentPhoto(photo);
  }

  return (
    <BrowserContainer>
      <PhotoList
        photos={photos}
        showImageDetails={showImageDetails}
        addFavorite={addFavorite}
      />

      <EditPhotoForm
        photo={currentPhoto}
        updatePhoto={updatePhoto}
      />
    </BrowserContainer>
  );
}

export default PhotoBrowser;