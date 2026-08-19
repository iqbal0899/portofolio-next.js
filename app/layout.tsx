import "./globals.css";

export const metadata = {
  title: "Muhammad Iqbal | Web Developer",
  description: "Portfolio Muhammad Iqbal - Web Developer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}