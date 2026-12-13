import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "LUXIE — Less Noise. More Style.", description: "Premium streetwear essentials for the conscious individual." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body>{children}</body></html>;
}
