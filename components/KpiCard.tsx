
"use client";
import { Card, Statistic, Typography } from "antd";

export function KpiCard({ title, value, delta }: { title: string; value: string | number; delta?: string; }) {
  return (
    <Card>
      <Statistic title={title} value={value} />
      {delta && <Typography.Text type={delta.startsWith('-') ? 'danger' : 'success'} className="badge">{delta}</Typography.Text>}
    </Card>
  );
}
