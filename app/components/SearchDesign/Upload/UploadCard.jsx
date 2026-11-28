"use client";

import { useEffect, useRef, useState } from "react";
import BrowseButton from "./BrowseButton";
import SupportedFormats from "./SupportedFormats";
import UploadDropZone from "./UploadDropZone";
import UploadHeader from "./UploadHeader";
import UploadPreview from "./UploadPreview";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function UploadCard() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const previewUrls = useRef(new Set());

    useEffect(() => {
        const urls = previewUrls.current;

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
            urls.clear();
        };
    }, []);

    const handleFileSelected = (file) => {
        if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
            setErrorMessage("Choose a JPG, PNG, or WEBP image.");
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setErrorMessage("The image must be 10 MB or smaller.");
            return;
        }

        setErrorMessage("");
        const url = URL.createObjectURL(file);
        previewUrls.current.add(url);
        setSelectedImage({ file, url });
    };

    const handlePreviewReady = (url) => {
        if (selectedImage?.url !== url) {
            return;
        }

        previewUrls.current.forEach((previewUrl) => {
            if (previewUrl !== url) {
                URL.revokeObjectURL(previewUrl);
                previewUrls.current.delete(previewUrl);
            }
        });
    };

    return (
        <section className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-6 md:grid-cols-[1.05fr_0.95fr] md:gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
            <UploadPreview
                imageUrl={selectedImage?.url}
                onImageReady={handlePreviewReady}
                onFileSelected={handleFileSelected}
            />

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-7 lg:p-9">
                <UploadHeader />
                <UploadDropZone onFileSelected={handleFileSelected} />
                <SupportedFormats />
                <BrowseButton
                    onFileSelected={handleFileSelected}
                    className="mt-7 flex justify-center"
                />
                {errorMessage && (
                    <p className="mt-4 text-center text-sm font-medium text-red-600" role="alert">
                        {errorMessage}
                    </p>
                )}
            </div>
        </section>
    );
}
