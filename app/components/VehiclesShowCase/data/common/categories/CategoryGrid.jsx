import CategoryCard from "./CategoryCard";

export default function CategoryGrid({ categories }) {
    return (
        <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
            {categories.map((category) => (
                <CategoryCard
                    key={category.id}
                    category={category}
                />
            ))}
        </div>
    );
}