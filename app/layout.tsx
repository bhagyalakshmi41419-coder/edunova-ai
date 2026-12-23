import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EduNova AI",
  description: "Learn smarter. Explore further. Achieve more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
