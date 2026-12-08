import Link from "next/link";
import Stories from "./data/Stories";
import StorySlider from "./StorySlider";

export default function CustomerStories() {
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
                    mb-12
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
                        ⭐ Customer Stories
                    </h2>
                    <p
                        className="
                            mt-3
                            max-w-xl
                            text-slate-600
                        "
                    >
                        See how vehicle enthusiasts transformed
                        their cars with V2V customization.
                    </p>
                </div>
                <Link
                    href="/stories"
                    className="
                        font-semibold
                        text-orange-500
                        transition
                        hover:text-orange-600
                    "
                >
                    View All →
                </Link>
            </div>

            {/* Slider  stories */}

            <StorySlider
                stories={Stories}
            />
        </section>
    );
}