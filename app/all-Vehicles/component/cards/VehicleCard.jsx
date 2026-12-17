import Image from "next/image";
import Link from "next/link";


export default function VehicleCard({

    vehicle

}) {


    return (

        <div

            className="
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-md
            transition
            hover:-translate-y-2
            hover:shadow-xl
            "

        >


            {/* Vehicle Image */}

            <div

                className="
                relative
                h-52
                "

            >


                <Image

                    src={vehicle.image}

                    alt={vehicle.name}

                    fill

                    className="
                    object-contain
                    "

                />


            </div>




            {/* Vehicle Information */}


            <div

                className="
                p-5
                "

            >



                <h3

                    className="
                    text-xl
                    font-bold
                    "

                >

                    {vehicle.name}

                </h3>




                <div

                    className="
                    mt-3
                    space-y-2
                    text-sm
                    text-slate-600
                    "

                >


                    <p>

                    Brand:
                    {" "}
                    {vehicle.brand}

                    </p>



                    <p>

                    Body:
                    {" "}
                    {vehicle.bodyType}

                    </p>



                    <p>

                    Fuel:

                    {" "}

                    {

                        vehicle.fuel.join(", ")

                    }

                    </p>



                    <p>

                    Transmission:

                    {" "}

                    {

                        vehicle.transmission.join(", ")

                    }

                    </p>



                </div>





                {/* Button */}


                <Link


                    href={`/vehicles/${vehicle.slug}`}


                    className="
                    mt-5
                    block
                    rounded-xl
                    bg-orange-500
                    py-3
                    text-center
                    font-semibold
                    text-white
                    transition
                    hover:bg-orange-600
                    "

                >

                    Customize Vehicle


                </Link>




            </div>


        </div>


    );

}