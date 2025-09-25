/* eslint-disable prettier/prettier */
import { Fragment, useEffect, useMemo, useState } from 'react';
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
import { Department, IBillingPlan, useAuthContext } from '@/auth';
import { useApi } from '@/hooks';
import { COMMON_DEPARTMEN } from '@/config/api';
import { Button } from '@/components/ui/button';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}

const BillingPlan = () => {
  const {getBillingPlan, billingPlan, open, setOpen, setMode, setDataTemp } = useAuthContext();
  const { request } = useApi();

  useEffect(() => {
    (async () => {
      await getBillingPlan();
    })();
  }, []);

  console.log('billingComponent', billingPlan);

  const storageFilterId = 'billing-plan';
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





  


  const columns = useMemo<ColumnDef<IBillingPlan>[]>(() => [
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
      accessorFn: (row) => row.customerId,
      id: 'customerId',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Customer ID"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, filterValue) => {
        const customerId = row.original.customerId;

        return customerId?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none text-sm hover:text-success">
            {info.row.original.customerId}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[200px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.name,
      id: 'name',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Name"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const name = row.original.name;

        return name?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {info.row.original.name}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[200px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.startDate.toLocaleString(),
      id: 'startDate',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Start Date"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const startDate = row.original.startDate.toLocaleString();

        return startDate?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {new Intl.DateTimeFormat('en-US', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            }).format(new Date(info.row.original.startDate))}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[180px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.endDate.toLocaleString(),
      id: 'endDate',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="End Date"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const endDate = row.original.endDate.toLocaleString();

        return endDate?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none text-sm hover:text-success">
            {new Intl.DateTimeFormat('en-GB', {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false,
              timeZone: 'UTC'
            }).format(new Date(info.row.original.endDate))}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[185px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.billingFrequency,
      id: 'billingFrequency',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Billing Frequency"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const billingFrequency = row.original.billingFrequency;

        return billingFrequency?.toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {info.row.original.billingFrequency}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[120px]',
        cellClassName: ' font-normal'
      }
    },
    {
      accessorFn: (row) => row.isActive,
      id: 'isActive',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Is Active"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      enableSorting: true,
      filterFn: (row, columnId, filterValue) => {
        const isActive = row.original.isActive;

        return isActive?.toString().toLowerCase().includes(filterValue.toLowerCase());
      },
      cell: (info) => (
        <div className="flex flex-col gap-2">
          <span className="leading-none  text-sm  hover:text-success">
            {info.row.original.isActive ? 'Yes' : 'No'}
          </span>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[50px]',
        cellClassName: ' font-normal'
      }
    },
    {
      id: 'action',
      header: ({ column }) => (
        <DataGridColumnHeader
          title="Action"
          filter={<ColumnInputFilter column={column} />}
          column={column}
        />
      ),
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            className='bg-success'
            variant="default"
            size="sm"
            onClick={() =>{
                setOpen(true)
                setMode('edit')
                setDataTemp(row?.original)
            }}
          >
            <KeenIcon icon="ki-filled ki-price-tag" className='mr-1' />
           
          </Button>
        </div>
      ),
      meta: {
        headerClassName: 'min-w-[120px]',
        cellClassName: ' font-normal'
      }
    },
  ], [billingPlan, open]);

  const [searchTerm, setSearchTerm] = useState(() => {
    return localStorage.getItem(storageFilterId) || '';
  });

  useEffect(() => {
    localStorage.setItem(storageFilterId, searchTerm);
  }, [searchTerm]);

  const filteredData = useMemo(() => {
    if (!searchTerm) return billingPlan;

    return billingPlan?.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, billingPlan, open]);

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
        
      });
    }
  };

 

  const Toolbar = () => {
    const { table } = useDataGrid();

    return (
      <div className="card-header flex-wrap px-5 py-5 border-b-0">
        <h3 className="card-title">Plan</h3>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex gap-6">
            <div className="relative">
              <KeenIcon
                icon="magnifier"
                className="leading-none text-md text-gray-500 absolute top-1/2 start-0 -translate-y-1/2 ms-3"
              />
              <input
                type="text"
                placeholder="Search customer"
                className="input input-sm ps-8"
                value={(table.getColumn('customerId')?.getFilterValue() as string) ?? ''}
                onChange={(event) =>
                  table.getColumn('customerId')?.setFilterValue(event.target.value)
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
      sorting={[{ id: 'customerId', desc: false }]}
      toolbar={<Toolbar />}
      layout={{ card: true }}
    />
    
  );
};

export { BillingPlan };

