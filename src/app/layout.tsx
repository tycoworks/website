import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
});

const title = "tycoworks - Technical Marketing for Infrastructure Startups";
const description =
  "tycoworks helps infrastructure startups communicate their product and why it matters, through demos, sales training, and technical blog posts.";
const previewImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "tycoworks: Technical Marketing for Infrastructure Startups",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tycoworks.com"),
  title,
  description,
  icons: {
    icon: "/favicon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "tycoworks",
    title,
    description,
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

// Tells Google the site's name and logo (developers.google.com/search/docs/appearance/site-names)
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "tycoworks",
    url: "https://www.tycoworks.com/",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "tycoworks",
    url: "https://www.tycoworks.com/",
    logo: "https://www.tycoworks.com/logo.png",
    description,
    sameAs: ["https://blog.tycoworks.com/", "https://github.com/tycoworks"],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${firaCode.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
