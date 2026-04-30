import styled from "styled-components";

const Item = styled.div`
  display: block;
  cursor: pointer;
`;

const Image = styled.img`
  width: 75px;
  height: 75px;
  object-fit: cover;
`;

function FavoriteItem({ photo, removeFavorite }) {
  const imgURL =
    "https://www.randyconnolly.com/funwebdev/3rd/images/travel/square150/" +
    photo.filename;

  return (
    <Item onClick={() => removeFavorite(photo.id)}>
      <Image
        src={imgURL}
        alt={photo.title}
        title="Click to remove"
      />
    </Item>
  );
}

export default FavoriteItem;