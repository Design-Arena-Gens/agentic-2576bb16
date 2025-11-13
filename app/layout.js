export const metadata = {
  title: "School Assignments",
  description: "Landing page showcasing assignments for students",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
