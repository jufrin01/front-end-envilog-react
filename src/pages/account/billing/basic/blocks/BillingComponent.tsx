/* eslint-disable prettier/prettier */
import { useEffect, useMemo, useState } from 'react';
import { Column, ColumnDef, RowSelectionState } from '@tanstack/react-table';
import {
  DataGrid,
  DataGridColumnHeader,
  DataGridColumnVisibility,
  DataGridRowSelect,
  DataGridRowSelectAll,
  KeenIcon,
  useDataGrid
} from '@/components';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Department, IBillingComponent, useAuthContext } from '@/auth';
import { useApi } from '@/hooks';
import { COMMON_DEPARTMEN } from '@/config/api';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}

const BillingComponent = () => {
  const { billingComponent, getBillingComponent, getProducts, getSubProducts, currentUser, allUsers,products, subProducts, open, setOpen, mode, setMode, setDataTemp } = useAuthContext();
  const { request } = useApi();

  useEffect(() => {
    (async () => {
      await getBillingComponent();
      await getProducts();
    })();
  }, []);

  console.log('billingComponent', billingComponent);

  const storageFilterId = 'billing-filter';
  const ColumnInputFilter = <TData, TValue>({ column }: IColumnFilterProps<TData, TValue>) => {
    return (
      <Input
        placeholder="Filter..."
        value={(column.getFilterValue() as string) ?? ''}
        onChange={(event) => column.setFilterValue(event.target.value)}
        className="h-9 w-full max-w-40"
      />
    );
  };



  const handleEdit = (row: any) => {
    setDataTemp(row);
    if (setMode && setOpen) {
      setMode('edit');
      setOpen(!open);
    }
  };

  const handleDelete = async (row: any) => {
    try {
      if (!row?.id) throw new Error('Invalid row data');
      await request(`${COMMON_DEPARTMEN}/${row.id}`, { method: 'DELETE' });
      toast.success('Billing component deleted successfully');
      await getBillingComponent();
    } catch (error) {
      toast.error('Failed to delete Billing component');
      console.error('Error occurred while deleting Billing component', error);
    }
  };


  const columns = useMemo<ColumnDef<IBillingComponent>[]>(() => [
    {
      accessorKey: 'id',
      header: () => <DataGridRowSelectAll />,
      cell: ({ row }) => <DataGridRowSelect row={row} />,
      enableSorting: false,
      enableHiding: false,
      meta: {
        headerClassName: 'w-0'
      }
    },
    {
      accessorFn: (row) => row.code,
      id: 'code',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Code"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const code = row.original.code;

        return code?.toLowerCase().includes(filterValue.toLowerCase())
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  font-medium text-sm  hover:text-success">
            {info.row.original.code}
          </span>
          <span className="text-2sm  font-normal leading-3">
            {info.row.original.name}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[250px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.productId,
      id: 'product',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Product ID"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      cell: (info) => {
        const product = info.row.original;
        return (
          <div className="flex flex-col gap-2">
            <span className="leading-none text-sm hover:text-success">
              {product?.product?.productCode || '-'}
            </span>
            <span className="text-2sm  font-normal leading-3">
              {product?.product?.productName || '-'}
            </span>
          </div>
        );
      },
      meta: {
        headerClassName: 'min-w-[250px]',
        cellClassName: 'font-normal'
      }
    },
    {
      accessorFn: (row) => row.subProductId,
      id: 'product',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Sub Product ID"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const subProductId = row.original.subProductId;

        return subProductId?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => {
        const subProduct = info.row.original.subProduct;
        return (
          <div className="flex flex-col gap-2">
            <span className="leading-none text-sm hover:text-success">
              {subProduct?.productCode || ''}
            </span>
            <span className="text-2sm  font-normal leading-3">
              {subProduct?.productName || ''}
            </span>
          </div>
        );
      },
      meta: {
        headerClassName: 'min-w-[250px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.pricingType,
      id: 'pricingType',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Pricing Type"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const pricingType = row.original.pricingType;

        return pricingType?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {info.row.original.pricingType}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[150px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.unit,
      id: 'unit',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Unit"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const unit = row.original.unit;

        return unit?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  uppercase text-sm  hover:text-success">
            {info.row.original.unit}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[150px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.defaultPrice,
      id: 'defaultPrice',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Default Price"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const defaultPrice = row.original.defaultPrice;

        return defaultPrice?.toString().toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {Number(info.row.original.defaultPrice).toLocaleString('id-ID', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[150px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.currency,
      id: 'currency',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Currency"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const currency = row.original.currency;

        return currency?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {info.row.original.currency}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[150px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => new Date(row.createdAt).toLocaleString(),
      id: 'createdAt',
      enableSorting: true,
      header: ({ column }) => <DataGridColumnHeader title="Created At" column={column} />,
      cell: (info) => info.getValue(),
      meta: {
        headerTitle: 'Created At',
        headerClassName: 'w-[200px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => new Date(row.updatedAt).toLocaleString(),
      id: 'updatedAt',
      enableSorting: true,
      header: ({ column }) => <DataGridColumnHeader title="Updated At" column={column} />,
      cell: (info) => info.getValue(),
      meta: {
        headerTitle: 'Updated At',
        headerClassName: 'w-[200px]',
        cellClassName: ' font-normal'
      }
    },
  ], []);

  const [searchTerm, setSearchTerm] = useState(() => {
    return localStorage.getItem(storageFilterId) || '';
  });

  useEffect(() => {
    localStorage.setItem(storageFilterId, searchTerm);
  }, [searchTerm]);

  const filteredData = useMemo(() => {
    if (!searchTerm) return billingComponent;

    return billingComponent?.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, billingComponent, open]);

  const handleRowSelection = (state: RowSelectionState) => {
    const selectedRowIds = Object.keys(state);

    const selectedItems = selectedRowIds
      .map((rowId) => filteredData?.[parseInt(rowId)])
      .filter((item): item is Department => !!item?.id && !!item?.name);

    const selectedIds = selectedItems.map((item) => item.id);
    const selectedNames = selectedItems.map((item) => item.name);

    if (selectedIds.length > 0) {
      toast(`Total ${selectedIds.length} selected`, {
        description: `Nama: ${selectedNames.join(', ')}`,
        action: {
          label: 'Delete',
          onClick: () => {
            deleteIds(selectedIds);
          }
        }
      });
    }
  };

  const deleteIds = async (ids: string[]) => {
    try {
      if (ids.length === 0) throw new Error('Invalid row data');
      await request(`${COMMON_DEPARTMEN}/${ids}`, { method: 'DELETE' });
      toast.success('Billing component deleted successfully');
      await getBillingComponent();
    } catch (error) {
      toast.error('Failed to delete billing component');
      console.error('Error occurred while deleting billing component', error);
    }
  };

  const Toolbar = () => {
    const { table } = useDataGrid();

    return (
      <div className="card-header flex-wrap px-5 py-5 border-b-0">
        <h3 className="card-title">List</h3>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex gap-6">
            <div className="relative">
              <KeenIcon
                icon="magnifier"
                className="leading-none text-md text-gray-500 absolute top-1/2 start-0 -translate-y-1/2 ms-3"
              />
              <input
                type="text"
                placeholder="Search Components..."
                className="input input-sm ps-8"
                value={(table.getColumn('code')?.getFilterValue() as string) ?? ''}
                onChange={(event) =>
                  table.getColumn('code')?.setFilterValue(event.target.value)
                }
              />
            </div>
          </div>
          <DataGridColumnVisibility table={table} />
          <label className="switch switch-sm">
            <input
              name="check"
              type="checkbox"
              value="1"
              className="order-2"
              onChange={(event) => {
                table.getColumn('isActive')?.setFilterValue(event.target.checked ? '1' : '0');
              }}
            />
            <span className="switch-label order-1">Only Active Groups</span>
          </label>
        </div>
      </div>
    );
  };

  return (
    <DataGrid
      columns={columns}
      data={filteredData}
      rowSelection={true}
      onRowSelectionChange={(state) => handleRowSelection(state)}
      pagination={{ size: 10 }}
      sorting={[{ id: 'code', desc: false }]}
      toolbar={<Toolbar />}
      layout={{ card: true }}
    />
  );
};

export { BillingComponent };

