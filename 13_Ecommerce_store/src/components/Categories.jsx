
const categories = [
  {
    name: "Candles",
    image:
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600",
  },
  {
    name: "Drinkware",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600",
  },
  {
    name: "Stationery",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=600",
  },
  {
    name: "Home Decor",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600",
  },
  {
    name: "Gift Sets",
    image:
      "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600",
  },
];

function Categories() {
  return (
    <section className="categories-section" id="categories">
      <div className="section-heading">
        <p>CURATED FOR YOU</p>
        <h2>Explore Our Collections</h2>
        <span>Little things that make everyday special.</span>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <img src={category.image} alt={category.name} />
            <div className="category-overlay">
              <h3>{category.name}</h3>
              <span>Explore →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;
