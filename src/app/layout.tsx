import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SheBlooms | Flowers for every feeling", description: "Thoughtful bouquets and beautiful blooms from SheBlooms." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }