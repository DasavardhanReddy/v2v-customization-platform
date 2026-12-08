const stories = [
    {
        id: 1,
        customerName: "Rahul Sharma",
        customerImage: "/images/customer_story_images/customer_before_tata.png",

        vehicle: "Tata Nexon",
        vehicleYear: "2024",

        beforeImage: "/images/customer_story_images/customer_before_tata.png",
        afterImage: "/images/customer_story_images/customer_after_tata.png",

        rating: 5,

        review:
            "The AI Preview helped me choose the perfect alloy wheels before purchasing. The installation was quick, professional, and completely transformed the look of my Nexon.",

        installedParts: [
            "18\" Alloy Wheels",
            "LED Headlights",
            "Gloss Black Roof Wrap",
        ],

        buildSlug: "tata-nexon-black-edition",

        verified: true,
    },

    {
        id: 2,
        customerName: "Priya Patel",
        customerImage: "/images/customers/priya.jpg",

        vehicle: "Hyundai Creta",
        vehicleYear: "2023",

        beforeImage: "/images/customer-stories/creta-before.jpg",
        afterImage: "/images/customer-stories/creta-after.jpg",

        rating: 5,

        review:
            "The premium lighting package and body kit completely changed my Creta. Everything fit perfectly and the quality exceeded my expectations.",

        installedParts: [
            "LED DRLs",
            "Front Body Kit",
            "Rear Diffuser",
        ],

        buildSlug: "hyundai-creta-sport",

        verified: true,
    },

    {
        id: 3,
        customerName: "Arjun Singh",
        customerImage: "/images/customers/arjun.jpg",

        vehicle: "Mahindra Thar",
        vehicleYear: "2024",

        beforeImage: "/images/customer-stories/thar-before.jpg",
        afterImage: "/images/customer-stories/thar-after.jpg",

        rating: 5,

        review:
            "I wanted an off-road look for my Thar. The customization process was smooth, and the final result was exactly what I imagined.",

        installedParts: [
            "Off-road Alloy Wheels",
            "LED Light Bar",
            "Roof Carrier",
        ],

        buildSlug: "mahindra-thar-offroad",

        verified: true,
    },
];

export default stories;