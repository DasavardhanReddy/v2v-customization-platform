import vehicles from "../../data/All_vehicles";

import VehicleGrid from "../grids/VehicleGrid";



export default function VehicleList({

    searchTerm,

    vehicleFilters

}) {



    const filteredVehicles = vehicles.filter(

        (vehicle)=>{


            // Search text filter

            const matchesSearch =

                vehicle.model

                .toLowerCase()

                .includes(

                    searchTerm.toLowerCase()

                );





            // Brand filter

            const matchesBrand =

                vehicleFilters.brand === ""

                ||

                vehicle.brand === vehicleFilters.brand;






            // Year filter

            const matchesYear =

                vehicleFilters.year === ""

                ||

                vehicle.years.includes(

                    Number(vehicleFilters.year)

                );






            // Fuel filter

            const matchesFuel =

                vehicleFilters.fuel === ""

                ||

                vehicle.fuel.includes(

                    vehicleFilters.fuel

                );






            // Transmission filter

            const matchesTransmission =


                vehicleFilters.transmission === ""

                ||

                vehicle.transmission.includes(

                    vehicleFilters.transmission

                );






            // Body Type filter

            const matchesBodyType =


                vehicleFilters.bodyType === ""

                ||

                vehicle.bodyType === vehicleFilters.bodyType;







            return (

                matchesSearch

                &&

                matchesBrand

                &&

                matchesYear

                &&

                matchesFuel

                &&

                matchesTransmission

                &&

                matchesBodyType

            );


        }

    );





    return (

        <section

            className="
            mx-auto
            max-w-7xl
            px-6
            py-10
            "

        >



            <div

                className="
                mb-8
                flex
                items-center
                justify-between
                "

            >


                <h2

                    className="
                    text-3xl
                    font-bold
                    "

                >

                    All Vehicles

                </h2>



                <p

                    className="
                    text-slate-500
                    "

                >

                    {filteredVehicles.length} Vehicles Found


                </p>


            </div>





            <VehicleGrid

                vehicles={filteredVehicles}

            />




        </section>

    );


}