"use client";

import { useEffect, useState } from "react";

import announcements from "./announcement";
import AnnouncementItem from "./AnnouncementItem";

export default function AnnouncementBar() {
    const [currentAnnouncement, setCurrentAnnouncement] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    useEffect(() => {
        const interval = setInterval(() => {
            //fade out the announcement 
            setIsVisible(false);
            setTimeout(()=>{
                setCurrentAnnouncement((previous) => {
                    return (previous + 1) % announcements.length;
                });
                   setIsVisible(true);
            }, 500);
        }, 3000);
        return () => {
            clearInterval(interval);
        };

    }, []);
    const currentOffer = announcements[currentAnnouncement];
    return (
        <section className="w-full bg-slate-100 py-6">
            <div className="mx-auto max-w-7xl px-4">
              <AnnouncementItem
                    offer={currentOffer}
                    current={currentAnnouncement + 1}
                    total={announcements.length}
                    isVisible={isVisible}
                />
            </div>
        </section>
    );

}