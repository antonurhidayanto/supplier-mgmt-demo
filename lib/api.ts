
import dayjs from "dayjs";

export type Supplier = {
  id: string;
  code: string;
  name: string;
  nick: string;
  address: string;
  city: string;
  contact: string;
  status: "Active" | "In Progress" | "Blocked";
};

export type KPI = {
  label: string;
  value: string | number;
  delta?: string;
};

const suppliers: Supplier[] = [
  { id: "61000012", code: "STRM", name: "PT Setroom Indonesia", nick: "Setroom", address: "Fatmawati Raya St, 33", city: "Jakarta Selatan", contact: "Albert Einstein", status: "Active" },
  { id: "41000013", code: "SKSK", name: "PT Suka Suka", nick: "Sukasuka", address: "Cihampelas 88", city: "Bandung", contact: "James Lee", status: "In Progress" },
  { id: "41000014", code: "ARIB", name: "PT Angin Ribut", nick: "Angin", address: "Pulau Serangan", city: "Denpasar", contact: "Maria Chen", status: "Blocked" }
];

const kpis: KPI[] = [
  { label: "Total Supplier", value: 1869, delta: "+8% YoY" },
  { label: "New Supplier", value: 27, delta: "+1% YoY" },
  { label: "Avg Cost per Supplier", value: "Rp 320,3 Mn", delta: "-1% YoY" },
  { label: "Blocked Supplier", value: 31, delta: "-4% YoY" },
];

export async function fetchSuppliers(q?: string, status?: Supplier["status"]) {
  await new Promise(r => setTimeout(r, 300)); // simulate latency
  let data = suppliers;
  if (q) {
    const s = q.toLowerCase();
    data = data.filter(d => [d.name, d.nick, d.code, d.address, d.city, d.contact].some(v => v.toLowerCase().includes(s)));
  }
  if (status && status !== "Active") {
    data = data.filter(d => d.status === status);
  }
  return data;
}

export async function fetchKpis(): Promise<KPI[]> {
  await new Promise(r => setTimeout(r, 200));
  return kpis;
}

export type MaterialDetail = {
  id: string;
  detailId: string;
  name: string;
  materialId: string;
  price: number;
  uploadAt: string;
  status: "Active" | "Inactive";
};

export async function fetchSupplierById(id: string): Promise<Supplier | undefined> {
  await new Promise(r => setTimeout(r, 250));
  return suppliers.find(s => s.id === id || s.code === id);
}

export async function fetchMaterialDetails(supplierId: string): Promise<MaterialDetail[]> {
  await new Promise(r => setTimeout(r, 300));
  return [
    { id: "1", detailId: "83E30041UK", name: "Lenovo Yoga #83E30041UK", materialId: "Computer / Notebook", price: 19_000_000, uploadAt: dayjs("2025-01-01 10:23:01").toISOString(), status: "Active" }
  ];
}
