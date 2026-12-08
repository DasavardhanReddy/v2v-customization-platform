
export default function ProductsGrid({ Products }) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Products.map((product) => (
                <div
                    key={product.id}
                    className="
                        overflow-hidden
                        rounded-xl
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
                    {/* Product Image in the Grid */}
                    <div className="h-48 overflow-hidden">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                    </div>
                    <div className="p-4">
                        {/* Product Category  */}
                        <span className="
                            inline-block
                            rounded-full
                            bg-orange-100
                            px-3
                            py-1
                            text-xs
                            font-semibold
                            text-orange-600
                        ">
                            {product.category}
                        </span>

                        {/* Product Name */}
                        <h3 className="
                            mt-3
                            text-lg
                            font-bold
                            text-slate-900
                        ">
                            {product.name}
                        </h3>
                        {/* Star Rating */}
                        <div className="mt-2 flex items-center gap-2">
                            <span className="text-yellow-500">
                                ⭐⭐⭐⭐⭐
                            </span>

                            <span className="text-sm text-slate-600">
                                {product.rating}
                            </span>
                        </div>
                        {/* Customize Button the user */}
                        <button
                            className="
                                mt-5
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
            ))}
        </div>
    );
}
