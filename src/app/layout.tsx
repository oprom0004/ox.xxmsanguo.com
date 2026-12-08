import "./globals.css";
import type { Metadata } from "next";
import { ConfigProvider } from "@/context/ConfigContext";
import { GatewayProvider } from "@/features/DownloadGateway/GatewayContext";

export const metadata: Metadata = {
  title: {
    default: "欧易|ox.xxmsanguo.com",
    template: "欧易|%s",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <body className="bg-[#0b0e11] text-zinc-300 antialiased">
        <ConfigProvider>
          <GatewayProvider>
            {children}
          </GatewayProvider>
        </ConfigProvider>
      </body>
    </html>
  );
}
