import { useState } from "react";
import styled from "styled-components";
import FavoriteItem from "./FavoriteItem";

const Wrapper = styled.div`
  background: #e8f5f4;
  padding: 10px;
`;

const ToggleButton = styled.button`
  background: #22b8b0;
  color: white;
  border: none;
  padding: 6px 10px;
  margin-bottom: 8px;
  cursor: pointer;
`;

const Bar = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, 75px);
  gap: 10px;
  min-height: 85px;
`;

function FavoriteBar({ favorites, removeFavorite }) {
  const [visible, setVisible] = useState(true);

  function toggleVisibility() {
    setVisible(!visible);
  }

  return (
    <Wrapper>
      <ToggleButton onClick={toggleVisibility}>
        {visible ? "Hide Favorites" : "Show Favorites"}
      </ToggleButton>

      {visible && (
        <Bar className="favorites">
          {favorites.map((photo) => (
            <FavoriteItem
              key={photo.id}
              photo={photo}
              removeFavorite={removeFavorite}
            />
          ))}
        </Bar>
      )}
    </Wrapper>
  );
}

export default FavoriteBar;