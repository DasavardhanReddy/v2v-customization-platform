export default function StoryNavigation({
    onPrevious={previousStory},
    onNext={nextStory}
}) {

    return (
        <>
            {/* Previous Button */}
            <button
            onClick={onPrevious}
                className="
                    absolute
                    left-4
                    top-1/2
                    -translate-y-1/2

                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-2xl
                    shadow-lg
                    transition
                    hover:scale-110
                  hover:bg-slate-100
                "
            >
                ←
            </button>
            {/* Next Button */}
            <button
                onClick={onNext}
                className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2

                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                   text-2xl
                    shadow-lg
                    transition
                    hover:scale-110
                    hover:bg-slate-100
                "
            >
             →

            </button>
        </>
    );

}