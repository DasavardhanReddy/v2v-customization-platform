import VehicleCard from "../cards/VehicleCard";


export default function VehicleGrid({

    vehicles

}) {


    return (

        <div
            className="
            grid
            gap-6
            md:grid-cols-3
            "
        >

            {

                vehicles.map((vehicle)=>(

                    <VehicleCard

                        key={vehicle.id}

                        vehicle={vehicle}

                    />

                ))

            }


        </div>

    );

}