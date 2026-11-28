import { Upload } from "lucide-react";

export default function UploadHeader() {
    return (
        <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-md shadow-slate-900/15">
                <Upload aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Upload Vehicle Image
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                Upload your vehicle photo and let AI identify the vehicle and recommend compatible accessories.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-sm">
                <span>Professional</span>
                <span aria-hidden="true" className="text-slate-300">•</span>
                <span>Fast</span>
                <span aria-hidden="true" className="text-slate-300">•</span>
                <span>Accurate</span>
            </div>
        </div>
    );
}