
import "./globals.css";

export const metadata = {
  title: "Yash Patel | Developer Portfolio",
  description:
    "Yash Patel – B.Tech Computer Science and AI student, aspiring software developer. Explore my projects, skills and journey.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
