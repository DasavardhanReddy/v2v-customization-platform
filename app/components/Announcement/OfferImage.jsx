import Image from "next/image";

export default function OfferImage({ image, title }){
    return (
        <Image 
        src={image}
        alt={title}
        width={1200}
        height={600}
        className="h-[520px] w-full object-cover"
         />
);
}