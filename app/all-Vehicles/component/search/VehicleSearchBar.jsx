export default function VehicleSearchBar({

    searchTerm,

    setSearchTerm

}) {


    return (

        <div
            className="
            flex
            flex-col
            gap-2
            "
        >


            <label
                className="
                text-sm
                font-semibold
                "
            >

                Search Vehicle

            </label>



            <input

                value={searchTerm}


                onChange={(event)=>

                    setSearchTerm(event.target.value)

                }


                placeholder="Search Creta, Nexon..."

                className="
                rounded-xl
                border
                px-4
                py-3
                outline-none
                focus:border-orange-500
                "

            />


        </div>

    );

}