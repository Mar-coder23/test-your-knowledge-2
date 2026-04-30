import styled from "styled-components";
import { Link } from "react-router-dom";

const Header = styled.header`
  background: #102527;
  padding: 10px;
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  background: #22b8b0;
  color: white;
  border: none;
  padding: 6px 12px;
  cursor: pointer;
`;

function HeaderMenu() {
  return (
    <Header>
      <Link to="/">
        <Button>Home</Button>
      </Link>

      <Link to="/browse">
        <Button>Browse</Button>
      </Link>

      <Link to="/about">
        <Button>About</Button>
      </Link>
    </Header>
  );
}

export default HeaderMenu;