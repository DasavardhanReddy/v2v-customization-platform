// import Link from "next/link";

// import categories from "../../categories";

// import CategoryGrid from "./CategoryGrid";

// export default function TrendingCategories() {
//     return (
//         <section
//             className="
//                 py-16
//             "
//         >
//             <div
//                 className="
//                     mb-10
//                     flex
//                     items-center
//                     justify-between
//                 "
//             >
//                 <div>
//                     <h2
//                         className="
//                             text-3xl
//                             font-bold
//                             text-slate-900
//                         "
//                     >
//                         🔥 Trending Categories
//                     </h2>

//                     <p
//                         className="
//                             mt-2
//                             text-slate-600
//                         "
//                     >
//                         Explore the most popular vehicle customization categories.
//                     </p>
//                 </div>

//                 <Link
//                     href="/categories"
//                     className="
//                         font-semibold
//                         text-orange-500
//                         transition-colors
//                         duration-300
//                         hover:text-orange-600
//                     "
//                 >
//                     View All →
//                 </Link>
//             </div>

//             {/* Categories Grid */}
//             <CategoryGrid
//                 categories={categories}
//             />
//         </section>
//     );
// }
import Link from "next/link";
import categories from "../../categories";
import CategoryGrid from "./CategoryGrid";

export default function TrendingCategories() {

    return (
        <section className="space-y-6">

            <div className="flex justify-between items-center">

                <div>
                    <h2 className="text-2xl font-bold">
                        🔥 Trending Categories
                    </h2>

                    <p className="text-sm text-gray-500">
                        Explore popular customization categories.
                    </p>
                </div>

                <Link href="/categories"
                    className="text-orange-500 font-semibold">
                    View All →
                </Link>

            </div>

            <CategoryGrid
                categories={categories.slice(0, 4)}
            />

        </section>
    );
}