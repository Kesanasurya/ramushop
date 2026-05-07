const features = [
  {
    icon: 'fa-truck',
    title: 'Fresh Delivery',
    text: 'We deliver fresh bananas daily from our farm to your doorstep.',
  },
  {
    icon: 'fa-certificate',
    title: '100% Organic',
    text: 'All our bananas are grown naturally without any chemicals or pesticides.',
  },
  {
    icon: 'fa-leaf',
    title: 'Premium Quality',
    text: 'Hand-picked and carefully selected for the best taste and nutrition.',
  },
  {
    icon: 'fa-shield-heart',
    title: 'Health Guaranteed',
    text: 'Packed with essential nutrients and vitamins for your wellbeing.',
  },
];

export default function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">
                <i className={`fa-solid ${f.icon}`}></i>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
