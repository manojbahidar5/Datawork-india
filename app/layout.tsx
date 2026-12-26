import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "DataWork India | Data Entry Services",
  description: "Excel, Tally, typing and document processing services across India."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="hi"><body>{children}</body></html>;
}
