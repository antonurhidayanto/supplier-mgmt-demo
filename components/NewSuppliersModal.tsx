'use client';

import React, { useEffect, useState } from 'react';
import {
  App, 
  Button, 
  Form, 
  Input, 
  Modal, 
  Row, 
  Col, 
  Tabs, 
  Upload, 
  Table, 
  Space, 
  Radio, 
  Tooltip
} from 'antd';
import { PlusOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';

type AddressItem = { id: string; name: string; address: string };

export default function NewSupplierModal({
  open, onClose, onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: {
    name: string;
    nick?: string;
    addresses: (AddressItem & { isMain: boolean })[];
  }) => void;
}) {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [addr, setAddr] = useState<AddressItem[]>([]);
  const [mainId, setMainId] = useState<string | null>(null);


  useEffect(() => {
    if (open) {
      form.resetFields();
      const init = [
        { id: 'a1', name: 'Head Office',  address: 'Fatmawati Raya St, 123' },
        { id: 'a2', name: 'Branch Office', address: 'Ciawi, 99' },
      ];
      setAddr(init);
      setMainId('a1');
    }
  }, [open, form]);

  const addAddress = () => {
    const id = Math.random().toString(36).slice(2, 9);
    setAddr(a => [...a, { id, name: 'New Address', address: '' }]);
  };

  const columns = [
    {
      title: '',
      dataIndex: 'ops',
      width: 48,
      render: (_: any, r: AddressItem) => (
        <Tooltip title="Delete">
          <Button size="small" type="text" icon={<DeleteOutlined />} onClick={() => setAddr(a => a.filter(x => x.id !== r.id))} />
        </Tooltip>
      ),
    },
    {
      title: 'Name',
      dataIndex: 'name',
      width: 220,
      render: (_: any, r: AddressItem) => (
        <Input value={r.name} onChange={e => setAddr(a => a.map(x => x.id === r.id ? { ...x, name: e.target.value } : x))} />
      ),
    },
    {
      title: 'Address',
      dataIndex: 'address',
      render: (_: any, r: AddressItem) => (
        <Input.TextArea
          autoSize={{ minRows: 1, maxRows: 3 }}
          value={r.address}
          onChange={e => setAddr(a => a.map(x => x.id === r.id ? { ...x, address: e.target.value } : x))}
        />
      ),
    },
    {
      title: 'Main',
      dataIndex: 'main',
      width: 80,
      align: 'center' as const,
      render: (_: any, r: AddressItem) => (
        <Radio checked={mainId === r.id} onChange={() => setMainId(r.id)} />
      ),
    },
  ];

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title="New Supplier"
      width={920}
      destroyOnClose
      footer={
        <Space>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary" onClick={() => {
            form.validateFields().then(values => {
              if (!addr.length) return message.warning('Please add at least one address');
              if (!mainId)   return message.warning('Please select main address');
              onCreate({
                name: values.name,
                nick: values.nick,
                addresses: addr.map(x => ({ ...x, isMain: x.id === mainId })),
              });
            });
          }}>Save</Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col xs={24} md={8}>
            <Form.Item label="Logo" name="logo">
              <Upload.Dragger multiple={false} maxCount={1} beforeUpload={() => false}>
                <p className="ant-upload-drag-icon"><UploadOutlined /></p>
                <p className="ant-upload-text">Click or drag file to upload</p>
              </Upload.Dragger>
            </Form.Item>
          </Col>
          <Col xs={24} md={16}>
            <Form.Item
              label="Supplier Name"
              name="name"
              rules={[{ required: true, message: 'Supplier name is required' }]}
            >
              <Input placeholder="PT Setroom Indonesia" />
            </Form.Item>
            <Form.Item label="Nick Name" name="nick">
              <Input placeholder="Setroom" />
            </Form.Item>
          </Col>
        </Row>

        <Tabs
          defaultActiveKey="address"
          items={[
            {
              key: 'address',
              label: 'Address',
              children: (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 8 }}>
                    <Button icon={<PlusOutlined />} onClick={addAddress}>Add</Button>
                  </div>
                  <Table size="small" rowKey="id" columns={columns as any} dataSource={addr} pagination={false} />
                </div>
              ),
            },
            { key: 'contacts',  label: 'Contacts',     children: <div>— (placeholder)</div> },
            { key: 'groups',    label: 'Groups',       children: <div>— (placeholder)</div> },
            { key: 'materials', label: 'Material List',children: <div>— (placeholder)</div> },
            { key: 'others',    label: 'Others',       children: <div>— (placeholder)</div> },
          ]}
        />
      </Form>
    </Modal>
  );
}
