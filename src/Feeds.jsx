import feeds from "../FeedsData"
import { useState,useEffect } from "react"

const images = [
  "https://m.media-amazon.com/images/I/81KkrQWEHIL._SX3000_.jpg",
  "https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg",
  "https://m.media-amazon.com/images/I/71niXI3lxlL._SX3000_.jpg",
];

function Feeds() {
  const[index, setIndex] = useState(0);

   useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex(index === 0 ? images.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex((index + 1) % images.length);
  };

  return (
    <div>
      <div className="banner">
            <img src="https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg" alt="banner" />
             <div className="arrow">
        <button className="left-btn" onClick={prevSlide}>‹</button>

        <img src={images[index]} alt="banner" />

        <button className="right-btn" onClick={nextSlide}>›</button>
      </div>
      </div>
  <div className="feeds">
      {feeds.map((item, index) => (
        <div className="feed-card" key={index}>
          <h3>{item.title}</h3>
          <img src={item.img} alt="" />
          <p>{item.link}</p>
        </div>
      ))}
    </div>
     </div>
  )
}

export default Feeds