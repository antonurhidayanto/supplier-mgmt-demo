'use client';

import { App, Card, Layout, Space, Typography } from 'antd';
import { KpiCard } from '@/components/KpiCard';
import SupplierTable from '@/components/SupplierTable';
import NewSupplierModal from '@/components/NewSuppliersModal';
import { useState } from 'react';

export default function SuppliersClient({ kpis }: { kpis: { label: string; value: string|number; delta?: string }[] }) {
    const { message } = App.useApp();
    const [open, setOpen] = useState(false);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Header style={{ background: '#fff' }}>
        <div className="container header">
          <Typography.Title level={4} style={{ margin: 0 }}>
            Supplier Management · Supplier List
          </Typography.Title>
        </div>
      </Layout.Header>
      <Layout.Content>
        <div className="container">
          <div className="kpis">
            {kpis.map(k => <KpiCard key={k.label} title={k.label} value={k.value} delta={k.delta} />)}
          </div>
          <Card>
            <Space direction="vertical" style={{ width: '100%' }} size="large">
              <SupplierTable onNewSupplier={() => setOpen(true)}/>
            </Space>
          </Card>
        </div>
        <NewSupplierModal
          open={open}
          onClose={() => setOpen(false)}
          onCreate={(payload) => {
            // TODO: panggil API create supplier di sini
            console.log('create supplier payload:', payload);
            message.success('Supplier saved');
            setOpen(false);
          }}
        />
      </Layout.Content>
      <Layout.Footer>
        <div className="container footer">Demo Test • Next.js + Ant Design</div>
      </Layout.Footer>
    </Layout>
  );
}
