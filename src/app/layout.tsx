import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "ODI | Organizational Decision Intelligence",
    description: "Propelling organizations through decision memory and flow analytics.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
