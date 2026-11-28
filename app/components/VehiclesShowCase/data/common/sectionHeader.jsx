export default function SectionHeader({
    title,
    buttonText,
    onButtonClick,
}) {
    return (
        <div className="mb-6 flex items-center justify-between">
            {/* Left Side */}
            <h2
                className="
                    text-3xl
                    font-bold
                    text-slate-900"
            >
                {title}
            </h2>

            {/* Right Side */}

            <button

                onClick={onButtonClick}

                className="
                    rounded-lg
                    border
                    border-slate-300
                    px-5
                    py-2
                    text-sm
                    font-medium
                    text-slate-700
                    transition-all
                    duration-300
                    hover:bg-orange-500
                    hover:text-white
                    hover:border-orange-500
                "

            >
                {buttonText} →
            </button>

        </div>

    );

}