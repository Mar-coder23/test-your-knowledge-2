import styled from "styled-components";

const Card = styled.div`
  background: white;
  display: grid;
  grid-template-columns: 75px 1fr;
  gap: 8px;
  padding: 8px;
  font-size: 11px;
  cursor: pointer;
`;

const Image = styled.img`
  width: 75px;
  height: 75px;
  object-fit: cover;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 12px;
`;

const Location = styled.p`
  margin: 2px 0 6px;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 6px;
`;

const Button = styled.button`
  background: #22b8b0;
  color: white;
  border: none;
  padding: 3px 6px;
  font-size: 10px;
  cursor: pointer;
`;

function PhotoThumb({ photo, showImageDetails, addFavorite }) {
  const imgURL =
    "https://www.randyconnolly.com/funwebdev/3rd/images/travel/square150/" +
    photo.filename;

  return (
    <Card onClick={() => showImageDetails(photo)}>
      <Image src={imgURL} alt={photo.title} />

      <div>
        <Title>{photo.title}</Title>
        <Location>
          {photo.city}, {photo.country}
        </Location>

        <ButtonRow>
          <Button>View</Button>

          <Button
            onClick={(e) => {
              e.stopPropagation();
              addFavorite(photo);
            }}
          >
            ❤️
          </Button>
        </ButtonRow>
      </div>
    </Card>
  );
}

export default PhotoThumb;