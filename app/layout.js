import "./globals.css";

export const metadata = {
  title: "Nobotech Solution Ltd — Engineering Connected Systems",
  description:
    "Nobotech Solution Ltd builds software, cloud infrastructure, and AI-driven systems for businesses that need their technology to actually connect.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
