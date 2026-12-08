import Link from "next/link";
import Products from "../../Products";
import ProductsGrid from "./ProductsGrid";

export default function TrendingProducts() {
    return (
        <section className="py-16">
            {/* Section Header */}
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900">
                        🛒 Trending Products
                    </h2>

                    <p className="mt-2 text-slate-600">
                        Upgrade your vehicle with our most popular accessories and customization products.
                    </p>
                </div>

                <Link
                    href="/products"
                    className="font-semibold text-orange-500 transition-colors duration-300 hover:text-orange-600"
                >
                    View All →
                </Link>
            </div>

            {/* Display First Four Products */}
            <ProductsGrid Products={Products.slice(0, 4)} />

        </section>
    );
}