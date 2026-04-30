import styled from "styled-components";

const Container = styled.div`
  background: #e8f5f4;
  padding: 10px;
  margin: 10px;
`;

const Item = styled.div`
  font-size: 12px;
`;

function Favorites({ favorites }) {
  return (
    <Container>
      <h3>Favorites</h3>

      {favorites.length === 0 ? (
        <p>No favorites yet</p>
      ) : (
        favorites.map((fav) => (
          <Item key={fav.id}>{fav.title}</Item>
        ))
      )}
    </Container>
  );
}

export default Favorites;