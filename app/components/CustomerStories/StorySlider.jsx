"use client";
import { useEffect, useState } from "react";
import StoryCard from "./StoryCard";
import StoryIndicators from "./StoryIndicators";
export default function StorySlider({ stories }) {
    // Which story is currently visible
    const [currentIndex, setCurrentIndex] = useState(0);
    // Controls pause and resume
    const [isPaused, setIsPaused] = useState(false);
    /*
        Move to next story
    */
    const nextStory = () => {
        setCurrentIndex((previousIndex) =>
           (previousIndex + 1) % stories.length

        );
    };
    /*
        Move to previous story
    */
    const previousStory = () => {
        setCurrentIndex((previousIndex) =>
            (previousIndex - 1 + stories.length)
            %
            stories.length
        );
    };
    /*
        Automatic sliding
    */
    useEffect(() => {
        // If user is reading,
        // don't start timer
        if (isPaused) return;
        const timer = setInterval(() => {
            nextStory();
        }, 5000);
        // Cleanup timer
        return () => {
            clearInterval(timer);
        };
    }, [isPaused]);
    return (
        <div
            className="
                relative
                mx-auto
                max-w-5xl
            "
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Current Story */}
            <StoryCard
                story={stories[currentIndex]}
            />
            {/* Previous Button */}
            <button
                onClick={previousStory}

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
                onClick={nextStory}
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
            {/* Dots */}
            <StoryIndicators
                total={stories.length}
                currentIndex={currentIndex}
            />
        </div>
    );
}