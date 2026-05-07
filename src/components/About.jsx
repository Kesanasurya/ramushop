export default function About() {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1587132137056-bfbf0166836e?auto=format&fit=crop&q=80&w=800"
              alt="Banana Farm"
            />
            <div className="experience-badge">
              <span className="number">15+</span>
              <span className="text">
                Years of<br />Farming
              </span>
            </div>
          </div>
          <div className="about-content">
            <h2 className="section-title">
              Cultivating the <br />
              <span className="text-highlight">Finest Bananas</span>
            </h2>
            <p>
              Ramu Shop Enterprise started with a simple vision: to bring the freshest,
              most nutritious bananas from our family-owned farms directly to your table.
            </p>
            <p>
              Our commitment to sustainable farming and organic practices ensures that
              every bite is not only delicious but also kind to our planet.
            </p>
            <ul className="about-list">
              <li>
                <i className="fa-solid fa-check-circle"></i> Sustainable &amp; Eco-friendly
                farming
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> 100% Quality Guarantee
              </li>
              <li>
                <i className="fa-solid fa-check-circle"></i> Supporting local farming
                communities
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
