
"use client";
import { Button, Input, Select, Space, Table, Tag, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useMemo, useState } from "react";
import { fetchSuppliers, type Supplier } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function SupplierTable({ onNewSupplier }: { onNewSupplier?: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Supplier[]>([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"All" | Supplier["status"]>("All");

  async function load() {
    setLoading(true);
    const res = await fetchSuppliers(q, status === "All" ? undefined : status);
    setData(res);
    setLoading(false);
  }

  useEffect(() => { 
    load(); 
  }, []);

  const columns: ColumnsType<Supplier> = useMemo(() => [
    { title: "#", dataIndex: "index", width: 60, render: (_,_r,i) => i+1 },
    { title: "Name", dataIndex: "name", render: (_v, r) => (<Space direction="vertical" size={0}>
        <Typography.Link onClick={() => router.push(`/suppliers/${r.id}`)}>{r.name}</Typography.Link>
        <Typography.Text type="secondary">{r.code} · [{r.nick}] · {r.city}</Typography.Text>
      </Space>) },
    { title: "Address", dataIndex: "address", responsive: ["md"] },
    { title: "Contact", dataIndex: "contact", responsive: ["md"] },
    { title: "Status", dataIndex: "status", width: 140, render: (v: Supplier["status"]) => {
      const color = v === "Active" ? "green" : v === "In Progress" ? "blue" : "red";
      return <Tag color={color}>{v}</Tag>;
    } },
  ], [router]);

  return (
    <Space direction="vertical" style={{ width: "100%" }} size="middle">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <Space wrap>
          <Input.Search placeholder="Search supplier..." enterButton allowClear value={q} onChange={e => setQ(e.target.value)} onSearch={load} />
          <Select
            value={status}
            onChange={setStatus as any}
            options={[{ value: "All", label: "All" }, { value: "Active", label: "Active" }, { value: "In Progress", label: "In Progress" }, { value: "Blocked", label: "Blocked" }]}
            style={{ width: 180 }}
          />
          <div style={{display:'flex', justifyContent:'flex-end'}}>
            <Button type="primary" onClick={onNewSupplier}>New Supplier</Button>
            <Button>Export</Button>
          </div>
        </Space>
        </div>
        <Table rowKey="id" loading={loading} columns={columns} dataSource={data} pagination={{ pageSize: 10 }} />
      </Space>
  );
}
