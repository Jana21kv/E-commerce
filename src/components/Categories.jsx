import "./Categories.css";

const categories = [
  {
    id: 1,
    emoji: "💻",
    title: "Electronics",
  },
  {
    id: 2,
    emoji: "📱",
    title: "Mobiles",
  },
  {
    id: 3,
    emoji: "⌚",
    title: "Watches",
  },
  {
    id: 4,
    emoji: "👟",
    title: "Shoes",
  },
  {
    id: 5,
    emoji: "🎧",
    title: "Headphones",
  },
  {
    id: 6,
    emoji: "⌨️",
    title: "Accessories",
  },
];

function Categories() {
  return (
    <section className="categories">

      <h2>Shop by Category</h2>

      <div className="category-grid">

        {categories.map((item) => (
          <div className="category-card" key={item.id}>

            <h1>{item.emoji}</h1>

            <h3>{item.title}</h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;