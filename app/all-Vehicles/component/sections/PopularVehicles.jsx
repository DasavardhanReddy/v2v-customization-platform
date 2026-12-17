import vehicles from "../../data/All_vehicles";
import VehicleCard from "../cards/VehicleCard";

export default function PopularVehicles(){

const popularVehicles =
vehicles.filter(
(vehicle)=>
vehicle.popular
);

return(
<section
className="
mx-auto
max-w-7xl
px-6
py-16
"
>


<div
className="
text-center
"
>

<h2
className="
text-3xl
font-bold
"
>

Popular Vehicles

</h2>


<p
className="
mt-3
text-slate-500
"
>

Most customized vehicles by users

</p>


</div>



<div

className="
mt-10
grid
gap-8
sm:grid-cols-2
lg:grid-cols-3
"

>


{
popularVehicles.map(
(vehicle)=>(

<VehicleCard

key={vehicle.id}

vehicle={vehicle}

/>

)

)
}



</div>



</section>

)

}