import { useEffect, useState } from "react";
import styled from "styled-components";

const Panel = styled.section`
  background: #dcefed;
  padding: 12px;
  width: 430px;
`;

const Heading = styled.h2`
  font-size: 14px;
  margin: 0 0 8px;
  color: #00645f;
`;

const LargeImage = styled.img`
  width: 100%;
  height: 260px;
  object-fit: cover;
  display: block;
  margin-bottom: 10px;
`;

const Label = styled.label`
  display: block;
  font-size: 11px;
  margin-top: 6px;
`;

const Input = styled.input`
  width: 100%;
  padding: 5px;
  border: none;
  box-sizing: border-box;
`;

const Button = styled.button`
  margin-top: 10px;
  padding: 6px 10px;
  background: #22b8b0;
  color: white;
  border: none;
  cursor: pointer;
`;

function EditPhotoForm({ photo, updatePhoto }) {
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (photo) {
      setTitle(photo.title);
      setCity(photo.city);
      setCountry(photo.country);
    }
  }, [photo]);

  if (!photo) {
    return (
      <Panel>
        <Heading>Edit Photo Details</Heading>
        <p>Click a photo to view details.</p>
      </Panel>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    const updatedPhoto = {
      ...photo,
      title,
      city,
      country,
    };

    updatePhoto(updatedPhoto);
  }

  const largeURL =
    "https://www.randyconnolly.com/funwebdev/3rd/images/travel/medium640/" +
    photo.filename;

  return (
    <Panel>
      <Heading>Edit Photo Details</Heading>

      <LargeImage src={largeURL} alt={title} />

      <form onSubmit={handleSubmit}>
        <Label>Title</Label>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />

        <Label>City</Label>
        <Input value={city} onChange={(e) => setCity(e.target.value)} />

        <Label>Country</Label>
        <Input value={country} onChange={(e) => setCountry(e.target.value)} />

        <Button type="submit">Save</Button>
      </form>
    </Panel>
  );
}

export default EditPhotoForm;