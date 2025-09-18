import type { Metadata } from 'next';
import './../styles/globals.css';
import AntdProvider from '@/components/AntProvider';
import Sidebar from '@/components/SideBar';

export const metadata: Metadata = {
  title: 'Supplier Management Demo',
  description: 'Demo Test UI built with Next.js + Ant Design',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AntdProvider>
            <Sidebar>{children}</Sidebar>
        </AntdProvider>
      </body>
    </html>
  );
}
