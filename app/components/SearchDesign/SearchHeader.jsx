export default function SearchHeader() {
    return (
        <div className="mx-auto mb-16 max-w-3xl text-center">

            {/* This is the   small badge */}
            <span className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
                🔥 FIND YOUR PERFECT RIDE
            </span>

            {/* This is the main heading */}
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Search Your Vehicle
            </h2>

            {/* This is the description about  it */}
            <p className="mt-4 text-lg leading-8 text-slate-600">
                Find the right parts and accessories for your vehicle.
                Search by model name or upload an image to get started.
            </p>

        </div>
    );
}