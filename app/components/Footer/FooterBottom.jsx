import Link from "next/link";

export default function FooterBottom() {

    return (
        <div
            className="
                border-t
                border-slate-800
            "
        >
            <div
                className="
                    mx-auto
                    flex
                    max-w-7xl
                    flex-col
                    items-center
                    justify-between
                    gap-4
                    px-6
                    py-6
                    text-sm
                    text-slate-400
                    md:flex-row
                "
            >
                {/* Copyright */}
                <p>
                    © {new Date().getFullYear()} V2V Customization.
                    All Rights Reserved.
                </p>
                {/* Built With */}
                <p>

                    Built with ❤️ by V2V Customization Team.
                </p>
                {/* Legal Links */}
                <div
                    className="
                        flex
                        gap-6
                    "
                >

                    <Link
                        href="/privacy"
                        className="
                            transition-colors
                            duration-300
                            hover:text-orange-500
                        "
                    >
                        Privacy
                    </Link>

                    <Link
                        href="/terms"
                        className="
                            transition-colors
                            duration-300
                            hover:text-orange-500
                        "
                    >
                        Terms
                    </Link>

                </div>
            </div>
        </div>
    );
}