export default function FilterSelect({

label,

value,

options,

onChange

}){


return(

<div>


<label>

{label}

</label>



<select

value={value}

onChange={(e)=>

onChange(e.target.value)

}


className="
mt-2
w-full
rounded-xl
border
px-4
py-3
"

>


<option value="">

All {label}

</option>


{

options.map((item)=>(

<option

key={item}

value={item}

>

{item}

</option>

))

}


</select>


</div>

)

}