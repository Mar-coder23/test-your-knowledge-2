import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
`;

function Home() {
  return (
    <Container>
      <h2>Home</h2>
      <p>Welcome to the Travel Image App.</p>
    </Container>
  );
}

export default Home;