import {
    Car,
    Sparkles,
    Wrench,
    ShieldCheck,
} from "lucide-react";
const icons = {
    Car,
    Sparkles,
    Wrench,
    ShieldCheck,
};

export default function FeaturesCard({ feature }) {
    const Icon = icons[feature.icon];

    return (
        <div
            className="
                group
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-8
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-orange-300
                hover:shadow-xl
            "
        >
            {/* Icon */}
            <div
                className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-orange-100
                    text-orange-500
                    transition-colors
                    duration-300
                    group-hover:bg-orange-500
                    group-hover:text-white
                "
            >
                <Icon size={32} />
            </div>

            {/* Title */}
            <h3
                className="
                    mt-6
                    text-xl
                    font-bold
                    text-slate-900
                "
            >
                {feature.title}
            </h3>

            {/* Description */}
            <p
                className="
                    mt-3
                    leading-7
                    text-slate-600
                "
            >
                {feature.description}
            </p>
        </div>
    );
}