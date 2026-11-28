import Image from "next/image";

export default function VehicleCard({ vehicle }) {

    return (
        <div>
            <div
    className="
        relative
        h-56
        overflow-hidden
    "
>

    <Image
        src={vehicle.image}
        alt={vehicle.model}
        fill
        className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-110
        "
    />

</div>
            <div className="p-5">
        </div>
          <p
             className="
             text-sm
            font-medium
            text-slate-500"
>
    {vehicle.brand}
</p>
<h3
    className="
        mt-1
        text-xl
        font-bold
        text-slate-900
    "
>
    {vehicle.model}
</h3>

<button
    className="
        mt-5
        w-full
        rounded-xl
        bg-orange-500
        py-3
        font-semibold
        text-white
        transition
        duration-300
        hover:bg-orange-600
    "
>
    Customize Vehicle →
</button>
</div>
    );
}


