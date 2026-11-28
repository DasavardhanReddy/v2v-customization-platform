import categories from "../components/VehiclesShowCase/data/categories";
import CategoryGrid from "../components/VehiclesShowCase/data/common/categories/CategoryGrid";
   export default function CategoriesPage() {
  return (
    <main>
      <h1>All Categories</h1>
      <CategoryGrid categories={categories} />
    </main>
  );
}