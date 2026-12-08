import Products from "../components/VehiclesShowCase/data/Products"; 
import ProductsGrid from "../components/VehiclesShowCase/data/common/Products/ProductsGrid";

export default function ProductsPage() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-10">

            <h1 className="mb-8 text-3xl font-bold">
                All Products
            </h1>

            <ProductsGrid Products={Products} />

        </main>
    );
}