"use client";

import { ImagePlus } from "lucide-react";
import { useState } from "react";

export default function UploadDropZone({ onFileSelected }) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDrop = (event) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files[0];

        if (file) {
            onFileSelected(file);
        }
    };

    return (
        <div
            onDragEnter={(event) => {
                event.preventDefault();
                setIsDragging(true);
            }}
            onDragOver={(event) => event.preventDefault()}
            onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsDragging(false);
                }
            }}
            onDrop={handleDrop}
            className={`mt-7 flex min-h-56 flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition-colors duration-200 sm:min-h-64 sm:px-7 ${
                isDragging
                    ? "border-slate-900 bg-slate-100"
                    : "border-slate-300 bg-slate-50 hover:border-slate-500 hover:bg-slate-100/80"
            }`}
        >
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                isDragging ? "bg-slate-900 text-white" : "bg-white text-slate-700 shadow-sm"
            }`}>
                <ImagePlus aria-hidden="true" className="h-7 w-7" strokeWidth={1.7} />
            </div>
            <h3 className="mt-5 text-lg font-semibold text-slate-900 sm:text-xl">
                Drag &amp; Drop Your Vehicle Image
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Simply drag your vehicle image here. You can also browse files below.
            </p>
        </div>
    );
}