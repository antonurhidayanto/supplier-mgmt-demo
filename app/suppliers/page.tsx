import { fetchKpis } from "@/lib/api";
import SuppliersClient from "./SuppliersClient";

export const dynamic = "force-dynamic";

export default async function SuppliersPage() {
  const kpis = await fetchKpis();
  return <SuppliersClient kpis={kpis} />;
}