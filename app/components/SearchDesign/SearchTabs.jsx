"use client";

// Client-side component  which help to handle  search tabs
import { useState } from "react";
export default function SearchTabs({ activeTab, setActiveTab }) {

    return (
        <div className="flex gap-4">
            <button
                onClick={() => setActiveTab("search")}
                className={`
                    flex-1
                    rounded-lg
                    px-6
                    py-3
                    font-semibold
                    transition
                    ${
                        activeTab === "search"
                            ? "bg-orange-500 text-white"
                            : "text-slate-600 hover:bg-slate-100"
                    }
                `}
            >
                🔍 Search Vehicle
            </button>
            <button
                onClick={() => setActiveTab("upload")}
                className={`
                    flex-1
                    rounded-lg
                    px-6
                    py-3
                    font-semibold
                    transition
                    ${
                        activeTab === "upload"
                            ? "bg-orange-500 text-white"
                            : "text-slate-600 hover:bg-slate-100"
                    }
                `}
            >
                📷 Upload Image
            </button>
        </div>
    );
}