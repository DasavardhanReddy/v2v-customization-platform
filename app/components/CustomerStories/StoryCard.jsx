import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Star } from "lucide-react";

export default function StoryCard({ story }) {
    return (
        <div
            className="
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-lg
            "
        >
            {/* Before / After Images */}
            <div className="grid grid-cols-2">
                <div className="relative h-60">
                    <Image
                        src={story.beforeImage}
                        alt="Before Customization"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="relative h-60">
                    <Image
                        src={story.afterImage}
                        alt="After Customization"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Content about  the vehicle customer name etc. */}
            <div className="p-8">   
                {/* Customer */}
                <div className="flex items-center justify-between">

                    <div>
                        <h3 className="text-2xl font-bold text-slate-900">
                            {story.customerName}
                        </h3>

                        <p className="mt-1 text-slate-500">
                            {story.vehicle} • {story.vehicleYear}
                        </p>
                    </div>

                    {story.verified && (
                        <BadgeCheck
                            className="text-green-500"
                            size={28}
                        />
                    )}

                </div>

                {/* Rating */}
                <div className="mt-5 flex gap-1">

                    {[...Array(story.rating)].map((_, index) => (
                        <Star
                            key={index}
                            size={18}
                            fill="currentColor"
                            className="text-yellow-500"
                        />
                    ))}

                </div>

                {/* Review */}
                <p
                    className="
                        mt-6
                        leading-8
                        text-slate-600
                    "
                >
                    "{story.review}"
                </p>

                {/* Installed Parts */}
                <div className="mt-8 flex flex-wrap gap-3">

                    {story.installedParts.map((part) => (

                        <span
                            key={part}
                            className="
                                rounded-full
                                bg-orange-100
                                px-4
                                py-2
                                text-sm
                                font-medium
                                text-orange-600
                            "
                        >
                            {part}
                        </span>

                    ))}

                </div>

                {/* Button */}
                <Link
                    href={`/builds/${story.buildSlug}`}
                    className="
                        mt-8
                        inline-flex
                        rounded-xl
                        bg-orange-500
                        px-6
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:bg-orange-600
                    "
                >
                    View This Build →
                </Link>

            </div>

        </div>
    );
}