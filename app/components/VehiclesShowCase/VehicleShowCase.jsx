import PopularVehicles from "./data/common/PopularVehicles";
import TrendingCategories from "./data/common/categories/TrendingCategories";


export default function VehicleShowcase() {
    return (
        <section
            className="
                mx-auto
                max-w-7xl
                px-6
                py-16
                space-y-20
            "
        >
            <PopularVehicles />

            <TrendingCategories />

            
        </section>
    );
}