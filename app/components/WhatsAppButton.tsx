"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { FaWhatsapp } from "@react-icons/all-files/fa/FaWhatsapp";

const WHATSAPP_NUMBER = "919712358689";

const quickOptions = [
    {
        label: "Book a Free Demo Class",
        message: "Hi TARK AI! I'd like to book a free demo class.",
    },
    {
        label: "Course & Fee Details",
        message: "Hi TARK AI! Please share your course syllabus and fee details.",
    },
    {
        label: "Talk to a Career Counselor",
        message: "Hi TARK AI! I'd like to speak with a career counselor for guidance.",
    },
];

export default function WhatsAppButton() {
    const pathname = usePathname();
    const [isHovered, setIsHovered] = useState(false);
    const [autoOpen, setAutoOpen] = useState(false);

    useEffect(() => {
        if (pathname !== "/") {
            setAutoOpen(false);
            return;
        }

        let hideTimer: ReturnType<typeof setTimeout>;
        const showTimer = setTimeout(() => {
            setAutoOpen(true);
            hideTimer = setTimeout(() => {
                setAutoOpen(false);
            }, 5000);
        }, 5000);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
        };
    }, [pathname]);

    const isOpen = isHovered || autoOpen;

    return (
        <div
            className="fixed bottom-6 right-6 z-50 flex flex-col items-end"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* 3 Hover Quick-Message Popups */}
            <AnimatePresence>
                {isOpen && (
                    <div className="flex flex-col items-end gap-2 pb-3">
                        {quickOptions.map((option, idx) => (
                            <motion.a
                                key={option.label}
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(option.message)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8, scale: 0.94 }}
                                transition={{
                                    duration: 0.2,
                                    delay: (quickOptions.length - 1 - idx) * 0.04,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xl text-[#071518] border border-slate-200/80 shadow-[0_10px_28px_rgba(7,21,24,0.12)] hover:bg-[#25D366] hover:text-white hover:border-[#25D366] text-[13px] font-semibold whitespace-nowrap transition-colors duration-200"
                            >
                                <FaWhatsapp
                                    size={15}
                                    className="text-[#25D366] group-hover:text-white transition-colors shrink-0"
                                    aria-hidden="true"
                                />
                                <span>{option.label}</span>
                            </motion.a>
                        ))}
                    </div>
                )}
            </AnimatePresence>

            {/* Main Floating WhatsApp Button */}
            <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi TARK AI! I'd like to know more about your programs.")}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
            >
                <FaWhatsapp size={26} />
            </a>
        </div>
    );
}
