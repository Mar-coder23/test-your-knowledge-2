import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
`;

function About() {
  return (
    <Container>
      <h2>About</h2>
      <p>This app demonstrates React routing and components.</p>
    </Container>
  );
}

export default About;