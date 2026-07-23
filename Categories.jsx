const categories = [
  {
    name: "Pizza",
    items: "120+ items",
    icon: "🍕",
    className: "category-pizza",
  },
  {
    name: "Burgers",
    items: "80+ items",
    icon: "🍔",
    className: "category-burger",
  },
  {
    name: "Indian",
    items: "200+ items",
    icon: "🍛",
    className: "category-indian",
  },
  {
    name: "Asian",
    items: "90+ items",
    icon: "🍜",
    className: "category-asian",
  },
  {
    name: "Chicken",
    items: "100+ items",
    icon: "🍗",
    className: "category-chicken",
  },
  {
    name: "Desserts",
    items: "70+ items",
    icon: "🍰",
    className: "category-dessert",
  },
];

function Categories() {
  return (
    <section className="categories">

      <div className="container">

        <div className="section-heading">

          <div>
            <p className="section-label">
              EXPLORE MENU
            </p>

            <h2>
              What are you <span>craving?</span>
            </h2>
          </div>

          <button className="view-all">
            View All →
          </button>

        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <div
              className={`category-card ${category.className}`}
              key={category.name}
            >

              <div className="category-icon">
                {category.icon}
              </div>

              <h3>
                {category.name}
              </h3>

              <p>
                {category.items}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;