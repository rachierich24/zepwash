import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZepWash — Premium Doorstep Car Wash Subscription",
  description: "Wake up to a spotless car every morning. Daily professional car cleaning at your doorstep with photo proof, GPS verification, and seamless subscription management.",
  keywords: [
    "doorstep car wash subscription",
    "daily car cleaning",
    "luxury car wash",
    "ZepWash",
    "car detailing service",
    "subscription car care"
  ],
  authors: [{ name: "ZepWash" }],
  openGraph: {
    title: "ZepWash — Premium Doorstep Car Wash Subscription",
    description: "Wake up to a spotless car every morning. Daily photo verification and attendance tracking.",
    type: "website",
    locale: "en_US",
    url: "https://zepwash.com",
    siteName: "ZepWash",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZepWash — Premium Doorstep Car Wash Subscription",
    description: "Wake up to a spotless car every morning. Daily professional car cleaning at your doorstep.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-midnight text-white selection:bg-electric/30">
        {children}
      </body>
    </html>
  );
}

