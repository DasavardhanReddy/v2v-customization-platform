import footerLinks from "./data/FooterLinks";

import FooterColumn from "./FooterColumn";
import FooterSocial from "./FooterSocial";
import FooterBottom from "./FooterBottom";

// Optional: If you already have a Logo component
// import Logo from "../Navbar/Logo";

export default function Footer() {

    return (

        <footer
            className="
                mt-24
                bg-slate-900
                text-white
            "
        >

            {/* Main Footer */}

            <div
                className="
                    mx-auto
                    grid
                    max-w-7xl
                    gap-12
                    px-6
                    py-16

                    md:grid-cols-2
                    lg:grid-cols-5
                "
            >

                {/* Company Information */}

                <div>

                    {/* Replace this with <Logo /> later if you want */}

                    <h2
                        className="
                            text-3xl
                            font-bold
                            text-orange-500
                        "
                    >
                        🚗 V2V
                    </h2>

                    <p
                        className="
                            mt-5
                            leading-7
                            text-slate-400
                        "
                    >
                        Transform your vehicle with premium
                        customization parts, AI-powered preview,
                        and expert recommendations.
                    </p>
                </div>
                {/* Company */}
                <FooterColumn
                    title="Company"
                    links={footerLinks.company}
                />
                {/* Services */}
                <FooterColumn
                    title="Services"
                    links={footerLinks.services}
                />
                {/* Support */}
                <FooterColumn
                    title="Support"
                    links={footerLinks.support}
                />
                {/* Social Media */}
                <FooterSocial />
            </div>
            {/* Bottom Footer */}
            <FooterBottom />
        </footer>
    );
}