import Image from "next/image";
import { CarFront, CheckCircle } from "lucide-react";
import BrowseButton from "./BrowseButton";

export default function UploadPreview({ imageUrl, onImageReady, onFileSelected }) {
    return (
        <section className="flex min-h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-7 lg:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                    Vehicle Preview
                </h2>
                {imageUrl && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 sm:text-sm">
                        <CheckCircle aria-hidden="true" className="h-4 w-4" />
                        Ready for AI Analysis
                    </span>
                )}
            </div>

            <div className="relative mt-5 flex min-h-72 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-slate-100 to-slate-200 sm:min-h-96">
                <div aria-hidden="true" className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] [background-size:34px_34px]" />
                {imageUrl ? (
                    <Image
                        src={imageUrl}
                        alt="Selected vehicle"
                        fill
                        unoptimized
                        onLoad={() => onImageReady(imageUrl)}
                        onError={() => onImageReady(imageUrl)}
                        className="z-10 object-contain p-4 sm:p-6"
                    />
                ) : (
                    <div className="relative z-10 flex flex-col items-center px-5 text-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white bg-white/80 text-slate-400 shadow-lg shadow-slate-900/5 sm:h-28 sm:w-28">
                            <CarFront aria-hidden="true" className="h-14 w-14 sm:h-16 sm:w-16" strokeWidth={1.15} />
                        </div>
                        <p className="mt-5 text-base font-semibold text-slate-700">Your vehicle, in focus</p>
                        <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500">
                            Your selected image will appear here, ready for your customization journey.
                        </p>
                    </div>
                )}
            </div>

            {imageUrl && (
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <BrowseButton
                        label="Change Image"
                        className="flex flex-1 justify-center"
                        onFileSelected={onFileSelected}
                    />
                    <button
                        type="button"
                        className="flex-1 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-800 transition duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    >
                        Continue
                    </button>
                </div>
            )}
        </section>
    );
}