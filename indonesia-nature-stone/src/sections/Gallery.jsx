import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const images = [
    "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  ];

  return (
    <section className="gallery" id="gallery">

      <h2>Gallery</h2>

      <div className="gallery-grid">

        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
          />
        ))}

      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={images.map((src) => ({ src }))}
      />

    </section>
  );
}

export default Gallery;
