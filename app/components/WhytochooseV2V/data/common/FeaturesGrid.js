
import FeaturesCard from "./FeaturesCard";

export default function FeaturesGrid({ features }) {
    return (
        <div
            className="
                grid
                grid-cols-1
                gap-6
                sm:grid-cols-2
                lg:grid-cols-4
            "
        >
            {features.map((feature) => (
                <FeaturesCard
                    key={feature.id}
                    feature={feature}
                />
            ))}
        </div>
    );
} 