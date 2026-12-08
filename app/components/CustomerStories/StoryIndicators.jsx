export default function StoryIndicators({
    total,
    currentIndex
}) {
    return (
        <div
            className="
                mt-8
                flex
                justify-center
                gap-3
            "
        >
            {
                Array.from({ length: total }).map((_, index) => (
                    <button
                        key={index}
                        className={`
                            h-3
                            w-3
                            rounded-full
                            transition-all
                            duration-300
                            ${
                                currentIndex === index
                                    ?
                                    "bg-orange-500 scale-125"
                                    :
                                    "bg-slate-300"
                            }
                        `}
                    />

                ))
            }

        </div>

    );
}