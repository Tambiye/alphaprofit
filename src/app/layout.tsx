import "@richaadgigi/stylexui/css/xui.min.css";
import "./globals.css";

import StyleXuiClient from "@/components/StyleXuiClient";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StyleXuiClient />
        {children}
      </body>
    </html>
  );
}
