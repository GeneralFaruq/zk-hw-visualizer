import "./globals.css";

export const metadata = {
  title: "ZK Hardware Visualizer",
  description: "Visualize proving speed for CPU, GPU and Cysic accelerator",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
