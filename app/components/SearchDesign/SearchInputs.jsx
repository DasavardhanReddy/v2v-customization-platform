export default function SearchInput() {
    return (
        <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <input
                    type="text"
                    placeholder="Search your vehicle (e.g. Tata Nexon)"
                    className="flex-1 px-6 py-5 text-lg outline-none"
                />
                <button
                    className="bg-orange-500 px-8 font-semibold text-white transition hover:bg-orange-600"
                >
                    🔍 Search
                </button>
            </div>
        </div>
    );
}