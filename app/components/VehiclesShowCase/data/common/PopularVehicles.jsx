import Link from "next/link";
import vehicles from "../Vehicles";
import VehicleGrid from "./VehicleGrid";
export default function PopularVehicles() {
    return (
        <section
            className="
                py-16
            "
        >
            {/* Section Header of the popular vehicle */}
            <div
                className="
                    mb-10
                    flex
                    items-center
                    justify-between
                "
            >
                <div>
                    <h2
                        className="
                            text-3xl
                            font-bold
                            text-slate-900
                        "
                    >
                        ⭐ Popular Vehicles
                    </h2>

                    <p
                        className="
                            mt-2
                            text-slate-600
                        "
                    >
                        Discover the most customized vehicles loved by our customers.
                    </p>
                </div>
                <Link
                // this will be link to the vehicles page where all the vehicles will be displayed
                    href="/vehicles"
                    className="
                        font-semibold
                        text-orange-500
                        transition-colors
                        duration-300
                        hover:text-orange-600
                    "
                >
                    View All →
                </Link>
            </div>

            {/* Vehicle Grid */}

            <VehicleGrid
                vehicles={vehicles}
            />
        </section>
    );
}