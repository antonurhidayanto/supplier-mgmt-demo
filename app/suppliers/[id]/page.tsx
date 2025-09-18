import { fetchMaterialDetails, fetchSupplierById } from '@/lib/api';
import SupplierDetailClient from './SupplierDetailClient';

type Props = { params: { id: string } };

export default async function SupplierDetailPage({ params }: Props) {
  const supplier = await fetchSupplierById(params.id);
  if (!supplier) return <div className="container">Supplier not found.</div>;
  const mats = await fetchMaterialDetails(supplier.id);
  return <SupplierDetailClient supplier={supplier} mats={mats} />;
}
