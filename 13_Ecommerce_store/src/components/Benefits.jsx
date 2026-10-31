
const benefits = [
  {
    icon: "✧",
    title: "Free Shipping",
    description: "Complimentary delivery on orders above ₹999.",
  },
  {
    icon: "♡",
    title: "Thoughtful Packaging",
    description: "Every order packed with care and attention.",
  },
  {
    icon: "♧",
    title: "Sustainable Choices",
    description: "Consciously selected products and materials.",
  },
];

function Benefits() {
  return (
    <section className="benefits-section">
      {benefits.map((benefit) => (
        <div className="benefit-card" key={benefit.title}>
          <span className="benefit-icon">{benefit.icon}</span>

          <h3>{benefit.title}</h3>

          <p>{benefit.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Benefits;
