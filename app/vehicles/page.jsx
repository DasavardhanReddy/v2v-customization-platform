
"use client";

import { useState } from "react";

import VehicleHero from "../all-Vehicles/component/hero/VehicleHero";
import SearchPanel from "../all-Vehicles/component/search/SearchPanel";
import VehicleList from "../all-Vehicles/component/sections/VehicleList";

export default function VehiclesPage() {

    const [searchTerm, setSearchTerm] = useState("");

    const [vehicleFilters, setVehicleFilters] = useState({
        brand: "",
        year: "",
        fuel: "",
        transmission: "",
        bodyType: ""
    });

    return (
        <main>

            <VehicleHero />

            <SearchPanel
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                vehicleFilters={vehicleFilters}
                setVehicleFilters={setVehicleFilters}
            />

            <VehicleList
                searchTerm={searchTerm}
                vehicleFilters={vehicleFilters}
            />

        </main>
    );
}
