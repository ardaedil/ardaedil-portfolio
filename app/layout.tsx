import type { Metadata } from "next";
import "./globals.css";

export const viewport = { width:"device-width", initialScale:1, themeColor:"#090b10" };
export const metadata: Metadata = {
 metadataBase:new URL("https://ardaedil.com"),
 title:"Arda Edil | Engineer, Researcher & Builder",
 description:"Computer Science at the University of Michigan. Selected work in applied AI, software engineering, research, and entrepreneurship.",
 openGraph:{title:"Arda Edil | Engineer, Researcher & Builder",description:"Selected work in applied AI, software engineering, research, and entrepreneurship.",type:"website"}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {
 return <html lang="en"><body className="min-h-screen bg-[#090b10] text-[#f3f5fa]">{children}</body></html>;
}
