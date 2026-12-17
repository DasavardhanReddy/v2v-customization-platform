import vehicles from "../All_vehicles";

export function getVehicleBySlug(slug){


    return vehicles.find(

        (vehicle)=>

            vehicle.slug === slug

    );


}