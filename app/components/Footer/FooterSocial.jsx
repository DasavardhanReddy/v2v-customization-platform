
import Link from "next/link";

import {
    FaInstagram,
    FaYoutube,
    FaFacebook,
    FaTwitter
} from "react-icons/fa";

import socialLinks from "./data/SocialLinks";
const icons = {
    instagram: FaInstagram,
    youtube: FaYoutube,
    facebook: FaFacebook,
    twitter: FaTwitter
};

export default function FooterSocial() {
    return (
        <div>
            <h3
                className="
                    mb-5
                    text-lg
                    font-semibold
                    text-white
                "
            >
                Follow Us 
            </h3>
            <div
                className="
                    flex
                    gap-4
                "
            >
                {
                    socialLinks.map((social) => {
                        const Icon = icons[social.icon];
                        return (
                            <Link
                                key={social.id}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    flex
                                    h-12
                                    w-12
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-slate-800
                                    text-slate-300
                                    transition-all
                                    duration-300
                                    hover:scale-110
                                    hover:bg-orange-500
                                    hover:text-white
                                "
                            >
                              {Icon && <Icon size={26} />}
                            </Link>

                        );
                    })
                }
            </div>
        </div>
    );
}