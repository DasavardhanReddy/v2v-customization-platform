import FilterSelect from "./FilterSelect";


export default function SearchPanel({

    searchTerm,

    setSearchTerm,

    vehicleFilters,

    setVehicleFilters

}) {



    const filters = [

        {
            label: "Brand",
            key: "brand",
            options: [
                "Hyundai",
                "Tata",
                "Mahindra",
                "Kia"
            ]
        },


        {
            label: "Year",
            key: "year",
            options: [
                "2018",
                "2019",
                "2020",
                "2021",
                "2022",
                "2023"
            ]
        },


        {
            label: "Fuel",
            key: "fuel",
            options: [
                "Petrol",
                "Diesel"
            ]
        },


        {
            label: "Transmission",
            key: "transmission",
            options: [
                "Manual",
                "Automatic"
            ]
        },


        {
            label: "Body Type",
            key: "bodyType",
            options: [
                "SUV",
                "Sedan",
                "Hatchback"
            ]
        }

    ];




    return (

        <section

            className="
            relative
            z-10
            mx-auto
            -mt-10
            max-w-7xl
            px-6
            "

        >


            <div

                className="
                rounded-3xl
                bg-white
                p-8
                shadow-xl
                "

            >


                {/* Search Input */}

                <input


                    value={searchTerm}


                    onChange={(event)=>

                        setSearchTerm(event.target.value)

                    }


                    placeholder="
                    Search by brand, model, year or fuel type...
                    "


                    className="
                    mb-6
                    w-full
                    rounded-xl
                    border
                    px-5
                    py-4
                    text-lg
                    "

                />




                {/* Filters */}


                <div

                    className="
                    grid
                    gap-5
                    md:grid-cols-5
                    "

                >


                {


                    filters.map((filter)=>(


                        <FilterSelect


                            key={filter.key}


                            label={filter.label}



                            value={vehicleFilters[filter.key]}



                            options={filter.options}



                            onChange={(value)=>


                                setVehicleFilters({

                                    ...vehicleFilters,

                                    [filter.key]:value

                                })


                            }


                        />


                    ))

                }


                </div>



            </div>


        </section>


    );

}