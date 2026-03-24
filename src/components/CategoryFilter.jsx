function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div>
      <button onClick={() => onSelect("")}>Todas</button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onSelect(cat.slug)}
          style={{ fontWeight: selected === cat.slug ? "bold" : "normal" }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter