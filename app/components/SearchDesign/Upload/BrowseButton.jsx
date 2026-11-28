"use client";

import { useRef } from "react";

export default function BrowseButton({
    onFileSelected,
    label = "Browse Files",
    className = "",
}) {
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];

        if (file) {
            onFileSelected(file);
        }

        event.target.value = "";
    };

    return (
        <div className={className || "mt-8 flex justify-center"}>
            <input
                type="file"
                ref={fileInputRef}
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleFileChange}
            />
            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-xl bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition duration-200 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
                {label}
            </button>
        </div>
    );
}