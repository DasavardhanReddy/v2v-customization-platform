import Image from "next/image";

export default function ProductsCard({ product }) {
    return (
        <div
            className="
                group
                overflow-hidden
                rounded-2xl
                border
                border-slate-200
                bg-white
                shadow-md
                transition-all
                duration-300
                hover:-translate-y-2
                hover:shadow-xl
            "
        >    
            {/* Product Image */}
            <div
                className="
                    relative
                    h-56
                    overflow-hidden
                "
            >
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                    "
                />
            </div>

            {/* Product Details in the Card */}
            <div className="p-5">

                {/* Category */}
                <span
                    className="
                        inline-block
                        rounded-full
                        bg-orange-100
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        text-orange-600
                    "
                >
                    {product.category}
                </span>

                {/* Product Name */}
                <h3
                    className="
                        mt-3
                        text-xl
                        font-bold
                        text-slate-900
                    "
                >
                    {product.name}
                </h3>

                {/* Rating  */}
                <p
                    className="
                        mt-2
                        text-sm
                        text-yellow-500
                    "
                >
                    ⭐ {product.rating}
                </p>

                {/* Button */}
                <button
                    className="
                        mt-6
                        w-full
                        rounded-xl
                        bg-orange-500
                        py-3
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:bg-orange-600
                    "
                >
                    Customize →
                </button>

            </div>
        </div>
    );
}