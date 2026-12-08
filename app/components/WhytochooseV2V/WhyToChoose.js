import features from "./data/features";
import FeaturesGrid from "./data/common/FeaturesGrid";
export default function WhyToChoose() {
    return (
        <section
            className="
                mx-auto
                max-w-7xl
                px-6
                py-20
            "
        >
            {/* Section Header */}
            <div
                className="
                    mx-auto
                    mb-14
                    max-w-3xl
                    text-center
                "
            >
                <h2
                    className="
                        text-4xl
                        font-bold
                        text-slate-900
                    "
                >
                    ⭐ Why Choose V2V?
                </h2>

                <p
                    className="
                        mt-5
                        text-lg
                        leading-8
                        text-slate-600
                    "
                >
                    Experience smarter vehicle customization with
                    AI-powered recommendations, trusted installation
                    experts, and premium-quality automotive products
                    designed for your vehicle.
                </p>
            </div>

            {/* Features Grid */}
            <FeaturesGrid
                features={features}
            />
        </section>
    );
}