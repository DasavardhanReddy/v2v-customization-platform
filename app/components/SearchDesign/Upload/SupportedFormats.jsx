import { FileImage, HardDrive } from "lucide-react";

export default function SupportedFormats() {
    return (
        <div className="mt-6 border-t border-slate-100 pt-5">
            <ul className="flex flex-wrap justify-center gap-2">
                {["JPG", "PNG", "WEBP"].map((format) => (
                    <li className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5" key={format}>
                        <FileImage aria-hidden="true" className="h-4 w-4 text-slate-500" />
                        <span className="text-xs font-semibold tracking-wide text-slate-700">{format}</span>
                    </li>
                ))}
            </ul>
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500">
                <HardDrive aria-hidden="true" className="h-4 w-4 text-slate-500" />
                <span>Maximum file size: <strong className="font-semibold text-slate-700">10 MB</strong></span>
            </div>
        </div>
    );
}