'use client';

import React from 'react';
import { Layout, Menu, Typography } from 'antd';
import {
  DashboardOutlined,
  TeamOutlined,
  OrderedListOutlined,
  CheckCircleOutlined,
  SettingOutlined,
  ApartmentOutlined,
  QuestionCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { usePathname, useRouter } from 'next/navigation';

const { Sider, Content } = Layout;

function useSelectedKey() {
  const pathname = usePathname();
  if (!pathname) return '/suppliers';
  if (pathname.startsWith('/suppliers')) return '/suppliers';
  return pathname;
}

const items: MenuProps['items'] = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
  {
    key: 'supplier-mgmt',
    icon: <TeamOutlined />,
    label: 'Supplier Management',
    children: [
      { key: '/suppliers/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
      { key: '/suppliers', icon: <OrderedListOutlined />, label: 'Supplier List' },
      { key: '/suppliers/review', icon: <CheckCircleOutlined />, label: 'Review & Approvals' },
      { key: '/suppliers/config', icon: <SettingOutlined />, label: 'Configurations' },
    ],
  },
  { key: '/funnel', icon: <ApartmentOutlined />, label: 'Funnel Management' },
];

export default function Sidebar({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const selectedKey = useSelectedKey();

  const onClick: MenuProps['onClick'] = (info) => {
    const k = String(info.key);
    if (k.startsWith('/')) router.push(k);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={248}
        breakpoint="lg"
        collapsedWidth={64}
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'auto',
          background: '#fff',
          borderRight: '1px solid #f0f0f0',
        }}
      >
      
        <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: '#1677ff' }} />
          <Typography.Text strong>DEMO TEST</Typography.Text>
        </div>

  
        <Menu
          mode="inline"
          items={items}
          onClick={onClick}
          defaultOpenKeys={['supplier-mgmt']}
          selectedKeys={[selectedKey]}
          style={{ borderRight: 0 }}
        />


        <div style={{ marginTop: 'auto', position: 'absolute', bottom: 0, width: '100%' }}>
          <Menu mode="inline" selectable={false} items={[
            { key: 'help', icon: <QuestionCircleOutlined />, label: 'Help & Support' },
            { key: 'me', icon: <UserOutlined />, label: 'John Doe' },
          ]} />
        </div>
      </Sider>

      <Layout>
        <Content>{children}</Content>
      </Layout>
    </Layout>
  );
}
