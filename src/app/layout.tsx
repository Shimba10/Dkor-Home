import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "D'KOR HOME Interiors | Award-Winning Interior Design Dallas TX",
  description:
    "Award-winning interior design firm in Dallas TX led by Dee Frazier. Full-service residential design, kitchen & bath, home renovation, and virtual consultations.",
  keywords: "interior design dallas, interior designer dallas tx, home decor dallas, kitchen designer dallas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
