'use client';

import { Card, Layout, Space, Tabs, Tag, Typography, Table, Button } from 'antd';
import { SupplierHeader } from '@/components/SupplierHeader';
import type { ColumnsType } from 'antd/es/table';

export default function SupplierDetailClient({
  supplier,
  mats,
}: {
  supplier: any;
  mats: any[];
}) {
  const matCols: ColumnsType<any> = [
    { title: 'Material Detail ID', dataIndex: 'detailId' },
    { title: 'Material Detail Name', dataIndex: 'name' },
    { title: 'Material ID', dataIndex: 'materialId' },
    { title: 'Price', dataIndex: 'price', render: (v: number) => v.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' }) },
    { title: 'Price Upload Date', dataIndex: 'uploadAt' },
    { title: 'Status', dataIndex: 'status', render: (v: string) => <Tag color={v === 'Active' ? 'green' : 'gold'}>{v}</Tag> },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Layout.Header style={{ background: '#fff' }}>
        <div className="container header">
          <Typography.Title level={4} style={{ margin: 0 }}>Supplier Management · Supplier Detail</Typography.Title>
        </div>
      </Layout.Header>
      <Layout.Content>
        <div className="container">
          <SupplierHeader supplier={supplier} />
          <Card style={{ marginTop: 16 }}>
            <Tabs
              defaultActiveKey="overview"
              items={[
                {
                  key: 'overview',
                  label: 'Overview',
                  children: (
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Typography.Title level={5}>Outstandings</Typography.Title>
                      <Table size="small" pagination={false} columns={[
                        { title: '#', dataIndex: 'i', render: (_: any, __: any, i: number) => i + 1 },
                        { title: 'Invoice Number', dataIndex: 'inv' },
                        { title: 'Project Name', dataIndex: 'pname' },
                        { title: 'Amount', dataIndex: 'amt' },
                        { title: 'Aging (days)', dataIndex: 'aging' },
                      ]} dataSource={[{ inv: 'INV1234', pname: 'Project ABC', amt: '123.000', aging: 34 }]} />
                      <Typography.Title level={5}>Performance Ratings</Typography.Title>
                      <Space direction="vertical">
                        <Card size="small" title="Feb 14, 2025 by User Legal">Price: — · Delivery Time: —</Card>
                        <Card size="small" title="Feb 12, 2025 by User Legal">Price: — · Delivery Time: —</Card>
                      </Space>
                    </Space>
                  ),
                },
                {
                  key: 'material',
                  label: 'Material Catalog',
                  children: (
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <Space style={{ justifyContent: 'space-between', width: '100%' }}>
                        <Typography.Title level={5} style={{ margin: 0 }}>Material Details</Typography.Title>
                        <Button type="primary">New Material Detail</Button>
                      </Space>
                      <Table rowKey="id" columns={matCols} dataSource={mats} />
                    </Space>
                  ),
                },
                {
                  key: 'invoices',
                  label: 'Invoices',
                  children: (
                    <Space direction="vertical" style={{ width: '100%' }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(140px, 1fr))', gap: 16 }}>
                        <Card><Typography.Text>Total Invoices</Typography.Text><Typography.Title level={3} style={{ margin: 0 }}>4,257</Typography.Title></Card>
                        <Card><Typography.Text>Paid</Typography.Text><Typography.Title level={3} style={{ margin: 0 }}>999</Typography.Title></Card>
                        <Card><Typography.Text>Outstanding</Typography.Text><Typography.Title level={3} style={{ margin: 0 }}>999</Typography.Title></Card>
                        <Card><Typography.Text>In Progress</Typography.Text><Typography.Title level={3} style={{ margin: 0 }}>1,869</Typography.Title></Card>
                      </div>
                      <Table size="small" columns={[
                        { title: 'Order ID (PO)', dataIndex: 'po' },
                        { title: 'Invoice No', dataIndex: 'inv' },
                        { title: 'Received Date', dataIndex: 'rcv' },
                        { title: 'Estimated Payment Date', dataIndex: 'pay' },
                      ]} dataSource={[]} />
                    </Space>
                  ),
                },
              ]}
            />
          </Card>
        </div>
      </Layout.Content>
    </Layout>
  );
}
