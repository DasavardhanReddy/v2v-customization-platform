import Image from "next/image";

export default function CategoryCard({ category }) {
    return (
        <div className="rounded-xl border shadow-sm overflow-hidden">

            {/* Image container */}
            <div className="relative w-full h-40">
                <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Category details */}
            <div className="p-3">
                <h3 className="font-bold text-sm">
                    {category.name}
                </h3>

                <p className="text-xs text-gray-500 mt-2">
                    {category.description}
                </p>

                <button className="bg-orange-500 text-white w-full py-2 mt-3 rounded-lg">
                    Explore →
                </button>
            </div>

        </div>
    );
}