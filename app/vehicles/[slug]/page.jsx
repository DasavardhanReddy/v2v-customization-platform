
import Image from "next/image";

import { getVehicleBySlug } from "../../all-Vehicles/data/utils/getVehicleBySlug";

export default async function VehicleDetailsPage({ params }) {

    // Step 1: Get slug from URL
    const { slug } = await params;

    // Step 2: Find vehicle using slug
    const vehicle = getVehicleBySlug(slug);

    // Step 3: Check vehicle exists
    if (!vehicle) {
        return <h1>Vehicle Not Found</h1>;
    }

    // Step 4: Display vehicle details
    return (
        <main className="mx-auto max-w-7xl px-6 py-12">

            <section className="grid gap-10 md:grid-cols-2">

                <div className="relative h-[400px]">
                    <Image
                        src={vehicle.image}
                        alt={vehicle.name}
                        fill
                        className="object-contain"
                    />
                </div>

                <div>
                    <h1 className="text-4xl font-bold">
                        {vehicle.name}
                    </h1>

                    <p className="mt-4 text-slate-600">
                        {vehicle.bodyType}
                    </p>

                    <div className="mt-6 space-y-3">

                        <p>
                            Years: {vehicle.years.join(", ")}
                        </p>

                        <p>
                            Fuel: {vehicle.fuel.join(", ")}
                        </p>

                        <p>
                            Transmission: {vehicle.transmission.join(", ")}
                        </p>

                    </div>

                    <button className="mt-8 rounded-xl bg-orange-500 px-8 py-3 font-semibold text-white">
                        Start Customization
                    </button>

                </div>

            </section>

        </main>
    );
}
