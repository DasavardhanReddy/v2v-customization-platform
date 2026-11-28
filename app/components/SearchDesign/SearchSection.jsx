"use client";

import { useState } from "react";
import SearchHeader from "./SearchHeader";
import SearchInputs from "./SearchInputs";
import SearchTabs from "./SearchTabs";
import UploadCard from "./Upload/UploadCard";

export default function SearchSection() {
    const [activeTab, setActiveTab] = useState("search");

    return (
        <section className="w-full bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">
                <SearchHeader />
                <SearchTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                {activeTab === "search" ? <SearchInputs /> : <UploadCard />}
            </div>
        </section>
    );
}