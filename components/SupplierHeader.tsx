
"use client";
import { Breadcrumb, Button, Card, Descriptions, Space, Tag, Typography } from "antd";
import { useMemo } from "react";
import type { Supplier } from "@/lib/api";

export function SupplierHeader({ supplier }: { supplier: Supplier; }) {
  const color = useMemo(() => supplier.status === "Active" ? "green" : supplier.status === "In Progress" ? "blue" : "red", [supplier.status]);
  return (
    <>
      <Breadcrumb items={[
        { title: "Supplier Management" },
        { title: "Supplier Detail" },
        { title: supplier.nick }
      ]} />
      <Space style={{ marginTop: 12, width: "100%" }} direction="vertical" size="middle">
        <Card>
          <Space align="start" style={{ justifyContent: "space-between", width: "100%" }}>
            <Space direction="vertical">
              <Typography.Title level={3} style={{ margin: 0 }}>{supplier.nick} <Tag color={color}>{supplier.status}</Tag></Typography.Title>
              <Typography.Text>{supplier.name}</Typography.Text>
              <Typography.Text type="secondary">{supplier.address}, {supplier.city}</Typography.Text>
            </Space>
            <Space>
              <Button type="default">History</Button>
              <Button type="primary">Next Stage</Button>
            </Space>
          </Space>
        </Card>
        <Card>
          <Descriptions size="small" column={4} items={[
            { key: "code", label: "Code", children: supplier.code },
            { key: "id", label: "Supplier ID", children: supplier.id },
            { key: "contact", label: "Primary Contact", children: supplier.contact },
            { key: "sla", label: "SLA Remaining", children: "05:00:10" },
          ]} />
        </Card>
      </Space>
    </>
  );
}
