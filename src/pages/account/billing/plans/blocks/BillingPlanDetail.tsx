/* eslint-disable prettier/prettier */
import { useEffect, useMemo, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Column, ColumnDef } from '@tanstack/react-table';
import { toast } from 'sonner';
import axios from 'axios';

import { DataGrid, DataGridColumnHeader } from '@/components';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { IBillingPlan, IBillingPlanComponent, useAuthContext } from '@/auth';
import { COMMON_BILL_PLAN_BY_ID } from '@/config/api';

const BillingPlanDetail = () => {
  // 1. Mengambil data dan fungsi dari context & URL
  const { planId } = useParams<{ planId: string }>();
  const { auth, billingComponent, getBillingComponent, updateBillingPlan } = useAuthContext();

  // 2. State untuk data plan, komponen yang bisa diedit, dan status UI
  const [planInfo, setPlanInfo] = useState<Partial<IBillingPlan> | null>(null);
  const [components, setComponents] = useState<IBillingPlanComponent[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 3. Fetch data plan dan daftar komponen saat komponen dimuat
  useEffect(() => {
    // Jangan lakukan fetch jika ID plan atau token otentikasi belum siap.
    // Ini mencegah race condition dan panggilan API yang gagal.
    if (!planId || !auth) {
      if (!planId) setLoading(false);
      return;
    }

    // Ambil daftar semua komponen yang bisa dipilih untuk dropdown
    getBillingComponent();

    const fetchPlanDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(COMMON_BILL_PLAN_BY_ID(planId), {
          headers: { Authorization: `Bearer ${auth.access_token}` },
        });

        if (response.data && response.data.data) {
          const fetchedPlan = response.data.data;
          setPlanInfo(fetchedPlan);
          setComponents(fetchedPlan.components || []);
        } else {
          throw new Error('Format respons tidak valid atau data kosong');
        }
      } catch (err: any) {
        console.error("Gagal mengambil detail plan:", err);
        setError("Tidak dapat memuat detail billing plan.");
        setComponents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanDetail();
    // Dependency array yang aman: effect hanya berjalan ulang jika ID plan atau auth berubah.
  }, [planId, auth, getBillingComponent]);

  // 4. Handler untuk mengelola perubahan pada tabel, dibungkus dengan useCallback untuk optimasi
  const handleComponentSelectChange = useCallback((index: number, componentId: string) => {
    const selected = billingComponent?.find((c) => c.id === componentId);
    if (!selected) return;

    setComponents(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        billingComponentId: selected.id,
        customPrice: selected.defaultPrice || 0,
        customCurrency: selected.currency || 'IDR',
        quota: 0,
        unit: selected.unit || '',
      };
      return updated;
    });
  }, [billingComponent]);

  const handleInputChange = useCallback((index: number, field: keyof IBillingPlanComponent, value: string | number) => {
    setComponents(prev => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [field]: typeof value === 'string' && !isNaN(Number(value)) ? Number(value) : value,
      };
      return updated;
    });
  }, []);

  const addComponent = useCallback(() => {
    if (!planId) return;

    const newComponent: IBillingPlanComponent = {
      id: `new-${Date.now()}`,
      billingPlanId: planId,
      billingComponentId: '',
      customPrice: 0,
      customCurrency: 'IDR',
      quota: 0,
      unit: '',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setComponents(prev => [...prev, newComponent]);
  }, [planId]);

  const removeComponent = useCallback((index: number) => {
    setComponents(prev => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  // 5. Handler untuk menyimpan semua perubahan
  const handleSaveChanges = async () => {
    if (!planId || !planInfo) return;

    setIsSaving(true);
    try {
      const payload = { ...planInfo, components };
      await updateBillingPlan(planId, payload);
      toast.success("Billing plan berhasil diperbarui!");
    } catch (err) {
      toast.error("Gagal menyimpan perubahan.");
      console.error("Save error:", err);
    } finally {
      setIsSaving(false);
    }
  };

  // 6. Definisi kolom untuk DataGrid, di-memoize untuk performa
  const columns = useMemo<ColumnDef<IBillingPlanComponent>[]>(
    () => [
      {
        accessorKey: 'billingComponentId',
        header: ({ column }) => <DataGridColumnHeader title="Product" column={column} />,
        cell: ({ row }) => (
          <Select
            value={row.original.billingComponentId}
            onValueChange={(value) => handleComponentSelectChange(row.index, value)}
          >
            <SelectTrigger className="w-full h-9">
              <SelectValue placeholder="Pilih Komponen" />
            </SelectTrigger>
            <SelectContent>
              {billingComponent?.map((comp) => (
                <SelectItem key={comp.id} value={comp.id}>{comp.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        ),
        size: 250,
      },
      ...(['customPrice', 'customCurrency', 'quota', 'unit'] as const).map((field) => ({
        accessorKey: field,
        header: ({ column }: any) => <DataGridColumnHeader title={field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())} column={column} />,
        cell: ({ row }: any) => (
          <Input
            value={row.original[field] ?? ''}
            onChange={(e) => handleInputChange(row.index, field, e.target.value)}
            className={'w-full'}
            type={field === 'customPrice' || field === 'quota' ? 'number' : 'text'}
          />
        ),
      })),
      {
        id: 'actions',
        cell: ({ row }) => (
          <Button variant="destructive" size="sm" onClick={() => removeComponent(row.index)}>
            Hapus
          </Button>
        ),
      }
    ],
    [billingComponent, handleComponentSelectChange, handleInputChange, removeComponent]
  );

  // Tampilan saat loading atau error
  if (loading) return <div className="p-6 text-center">Memuat data plan...</div>;
  if (error) return <div className="p-6 text-red-500 text-center">{error}</div>;

  // Tampilan utama komponen
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Detail Billing Plan</h2>
        {planInfo && (
          <div className="mt-2 text-gray-600">
            <p><strong>Nama Plan:</strong> {planInfo.name}</p>
            <p><strong>Customer ID:</strong> {planInfo.customerId}</p>
          </div>
        )}
      </div>

      <DataGrid
        columns={columns}
        data={components}
        toolbar={
          <div className="p-4 border-b">
            <h3 className="card-title font-semibold">Package</h3>
          </div>
        }
        layout={{ card: true }}
      />

      <div className="flex justify-between items-center mt-4">
        <Button variant="outline" onClick={addComponent}>+ Tambah Komponen</Button>
        <Button onClick={handleSaveChanges} disabled={isSaving}>
          {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </Button>
      </div>
    </div>
  );
};

export { BillingPlanDetail };

