import Image from "next/image";


export default function VehicleHero(){

return (

<section

className="
relative
overflow-hidden
bg-slate-950
text-white
"


>


<div

className="
mx-auto
grid
max-w-7xl
items-center
gap-10
px-6
py-20
md:grid-cols-2
"


>


{/* Content */}

<div>


<h1

className="
text-5xl
font-bold
leading-tight
"

>

Find Your

<span

className="
text-orange-500
"

>

 Vehicle

</span>


</h1>



<p

className="
mt-5
text-lg
text-slate-300
"

>

Search by brand, model, year and more
to start your customization journey.

</p>



<div

className="
mt-8
flex
gap-8
"

>


<div>

<span>
🛡️
</span>

100% Compatible

</div>



<div>

<span>
⚡
</span>

AI Preview

</div>



<div>

<span>
🔧
</span>

Installation

</div>


</div>


</div>




{/* Vehicle Image */}

<div

className="
relative
h-[350px]
"

>


<Image

src="/images/vehicles/creta.png"

alt="Vehicle"

fill

className="
object-contain
"

/>


</div>



</div>


</section>

);

}