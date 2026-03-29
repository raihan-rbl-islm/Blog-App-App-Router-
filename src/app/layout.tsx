"use client";

import { useEffect, useState } from "react";
import { useTheme } from "../store/themeStore";
import "../styles/globals.css";
import { Html } from "next/document";

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const isDark = useTheme((state) => state.isDark);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted) {
            document.documentElement.setAttribute(
                "data-theme",
                isDark ? "dark" : "light",
            );
        }
    }, [isDark, mounted]);

    if (!mounted) {
        return (
            <html lang="en">
                <body></body>
            </html>
        );
    }

    return (
        <html>
            <body>{children}</body>
        </html>
    );
}
