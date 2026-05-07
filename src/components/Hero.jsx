import bikeImage from "../assets/image.png";

export default function Hero() {
  return (
    <section className="hero">

      {/* LEFT SIDE */}
      <div className="hero-left">

        <span className="hero-badge">
          🍌 Fresh Banana Seller
        </span>

        <h1 className="hero-title">
          Meet Ramu
          <br />
          Your Banana Seller
        </h1>

        <p className="hero-text">
          Ramu sells fresh and healthy bananas directly
          from local farms. He provides good quality
          bananas at affordable prices with friendly service.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Shop Now
          </button>

          <button className="secondary-btn">
            About Ramu
          </button>
        </div>
      </div>

      {/* CENTER PLAY BUTTON */}
      <div className="hero-center">
        <div className="play-circle">
          ▶
        </div>
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-right">
        <img
          src={bikeImage}
          alt="Ramu Banana Seller"
        />
      </div>

    </section>
  );
}