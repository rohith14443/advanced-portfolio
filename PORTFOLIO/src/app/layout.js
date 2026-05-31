import "./globals.css";

export const metadata = {
  title: "ROHITH M | Full Stack Developer Portfolio",
  description: "Passionate Full Stack Developer building modern, scalable, and intelligent web applications. 4th Year B.Tech CSE at SRM Institute of Science and Technology, Chennai.",
  keywords: "Rohith M, Full Stack Developer, React, Node.js, SRM, Portfolio, Web Developer",
  authors: [{ name: "Rohith M" }],
  openGraph: {
    title: "ROHITH M | Full Stack Developer",
    description: "Building Futuristic Digital Experiences",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#020408" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
