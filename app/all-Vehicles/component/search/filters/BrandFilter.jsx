import FilterSelect from "../FilterSelect";


export default function BrandFilter({

    vehicleFilters,

    setVehicleFilters

}) {


    const brands=[

        "Hyundai",
        "Tata",
        "Mahindra",
        "Kia",
        "BMW",
        "Audi"

    ];



    return (

        <FilterSelect


            label="Brand"


            value={vehicleFilters.brand}



            onChange={(value)=>

                setVehicleFilters({

                    ...vehicleFilters,

                    brand:value

                })

            }



            options={brands}



            placeholder="All Brands"


        />

    );

}