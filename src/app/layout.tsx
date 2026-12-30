
// import type { Metadata } from "next";
// import { Inter, Playfair_Display } from "next/font/google";
// import "./globals.css";

// const inter = Inter({
//   variable: "--font-inter",
//   subsets: ["latin"],
// });

// const playfair = Playfair_Display({
//   variable: "--font-playfair",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Origo Wayanad | A Memorable Stay",
//   description:
//     "Discover Origo Wayanad. Explore our rooms, experiences and hospitality.",
// };

// export default function RootLayout({ children }: LayoutProps<"/">) {
//   return (
//     <html
//       lang="en"
//       className={`${inter.variable} ${playfair.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col overflow-x-clip bg-[#11110F]">
//         {children}
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Origo Wayanad | A Memorable Stay",
  description:
    "Discover Origo Wayanad. Explore our rooms, experiences and hospitality.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${playfair.variable} ${dmSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-[#11110F]">
        {children}
      </body>
    </html>
  );
}