import VehicleCard from "./VehicleCard";

export default function VehicleGrid({ vehicles }) {
    return (
        <div
            className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-4
                gap-6
            "
        >
            {vehicles.map((vehicle) => (
                <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                />
            ))}
        </div>
    );
}