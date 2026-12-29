
import React, { useState, useRef } from 'react';

function UploadImage() {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const circleStyle = {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '2px dashed #aaa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#f9f9f9',
    marginTop: '25px',
    marginLeft: '50px',
  };

  const placeholderStyle = {
    color: '#888',
    fontSize: '12px',
    textAlign: 'center',
    padding: '5px',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  return (
    <div >
      <div onClick={handleClick} style={circleStyle} title="Click to insert picture">
        {image ? (
          <img src={image} alt="Uploaded" style={imageStyle} />
        ) : (
          <span style={placeholderStyle}>Insert Evidence</span>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageChange}
        style={{ display: 'none' }}
      />
    </div>
  );
}

export default UploadImage;
