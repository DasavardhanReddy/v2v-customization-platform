import Link from "next/link";

export default function FooterColumn({
    title,
    links
}) {
    return (
        <div>

            {/* Column Title */}

            <h3
                className="
                    mb-5
                    text-lg
                    font-semibold
                    text-white
                "
            >
                {title}
            </h3>


            {/* Links */}

            <ul
                className="
                    space-y-3
                "
            >

                {
                    links.map((link) => (

                        <li key={link.name}>

                            <Link
                                href={link.href}
                                className="
                                    text-slate-400
                                    transition-colors
                                    duration-300
                                    hover:text-orange-500
                                "
                            >
                                {link.name}
                            </Link>

                        </li>

                    ))
                }

            </ul>

        </div>

    );

}