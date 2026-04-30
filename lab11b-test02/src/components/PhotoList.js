import styled from "styled-components";
import PhotoThumb from "./PhotoThumb";

const ListContainer = styled.section`
  width: 430px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

function PhotoList({ photos, showImageDetails }) {
  return (
    <ListContainer>
      {photos.map((photo) => (
        <PhotoThumb
          key={photo.id}
          photo={photo}
          showImageDetails={showImageDetails}
        />
      ))}
    </ListContainer>
  );
}

export default PhotoList;