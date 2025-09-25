/* eslint-disable prettier/prettier */
import React, { useMemo } from 'react';
import { Column, ColumnDef, RowSelectionState } from '@tanstack/react-table';
import {
  DataGrid,
  DataGridColumnHeader,
  DataGridColumnVisibility,
  DataGridRowSelect,
  DataGridRowSelectAll,
  useDataGrid,
} from '@/components';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { ISession, useAuthContext } from '@/auth';
import {IResult, UAParser} from 'ua-parser-js';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}

const CurrentSessions = () => {
  const {getSession, session } = useAuthContext();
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

  React.useEffect(() => {
    getSession();
  }, []);

  const columns = useMemo<ColumnDef<ISession>[]>(
    () => [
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
        accessorFn: (row) => row.userId,
        id: 'userId',
        header: ({ column }) => <DataGridColumnHeader title='User ID' filter={<ColumnInputFilter column={column} />} column={column} />,
        enableSorting: true,
        cell: (info) => info.getValue(),
        meta: {
          headerClassName: 'min-w-[200px]'
        },
      },
      {
        accessorFn: (row) => row.companyId,
        id: 'companyId',
        header: ({ column }) => <DataGridColumnHeader title='Company ID' column={column} />,
        enableSorting: true,
        cell: (info) => info.getValue(),
        meta: {
          headerClassName: 'min-w-[200px]',
        },
      },
      {
        accessorFn: (row) => row.ipAddress,
        id: 'ipAddress',
        header: ({ column }) => <DataGridColumnHeader title='IP Address' column={column} />,
        enableSorting: true,
        cell: (info) => info.getValue(),
        meta: {
          headerTitle: 'IP Address',
          headerClassName: 'w-[200px]',
        },
      },
      {
        accessorFn: (row) => row.userAgent,
        id: 'Browser',
        header: ({ column }) => <DataGridColumnHeader title='User Agent' column={column} />,
        enableSorting: true,
        cell: (info) => {
          const { browser, os, device ,cpu, engine} = new UAParser(info.row.original.userAgent).getResult() as IResult;
          return (
            <div className="flex flex-col gap-1">
              <span className="text-gray-700">{browser.name}</span>
              <span className="text-gray-500 text-sm">{os.name}</span>
              <span className="text-gray-500 text-sm">{device.type}</span>
              <span className="text-gray-500 text-sm">{cpu.architecture}</span>
              <span className="text-gray-500 text-sm">{engine.name}</span>
            </div>
          );
        },
        meta: {
          headerClassName: 'min-w-[240px]',
        },
      },
      {
        accessorFn: (row) => new Intl.DateTimeFormat('en-US', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false, timeZone: 'UTC' }).format(new Date(row.created)),
        id: 'created',
        header: ({ column }) => <DataGridColumnHeader title='Created' column={column} />,
        enableSorting: true,
        cell: (info) => info.getValue(),
        meta: {
          headerClassName: 'min-w-[200px]',
        },
      },
      // {
      //   id: 'click',
      //   header: () => '',
      //   enableSorting: false,
      //   cell: ({ row }) => (
      //     <button 
      //       className="btn btn-icon btn-light btn-clear btn-sm" 
      //       onClick={() => alert(`Clicked on action button for row ${row.original.userId}`)}
      //     >
      //       <KeenIcon icon="dots-vertical" />
      //     </button>
      //   ),
      //   meta: {
      //     headerClassName: 'w-[60px]',
      //   },
      // },
    ],
    []
  );

  const data: ISession[] = useMemo(() => session || [], [session]);

  const handleRowSelection = (state: RowSelectionState) => {
    const selectedRowIds = Object.keys(state);

    if (selectedRowIds.length > 0) {
      toast(`Total ${selectedRowIds.length} are selected.`, {
        description: `Selected row IDs: ${selectedRowIds}`,
        action: {
          label: 'Undo',
          onClick: () => console.log('Undo')
        }
      });
    }
  };

  const Toolbar = () => {
    const { table } = useDataGrid();

    return (
      <div className="card-header flex-wrap px-5 py-5 border-b-0">
        <h3 className="card-title">Current Sessions</h3>

        <div className="flex items-center flex-wrap gap-2.5">
          {/* <label className="switch switch-sm">
            <span className="switch-label">
              Only Active Users
            </span>
            <input name="check" type="checkbox" value="1" readOnly />
          </label> */}

          {/* <div className="flex gap-3">
            <Select defaultValue="1">
              <SelectTrigger className="min-w-32" size="sm">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent className="min-w-32">
                <SelectItem value="1">All Browsers</SelectItem>
                <SelectItem value="2">Chrome</SelectItem>
                <SelectItem value="3">Firefox</SelectItem>
                <SelectItem value="4">Edge</SelectItem>
                <SelectItem value="5">Safari</SelectItem>
                <SelectItem value="6">Brave</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="3">
              <SelectTrigger className="min-w-32" size="sm">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent className="min-w-32">
                <SelectItem value="1">All Locations</SelectItem>
                <SelectItem value="2">London</SelectItem>
                <SelectItem value="3">USA</SelectItem>
                <SelectItem value="4">Japan</SelectItem>
                <SelectItem value="5">Malaysia</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="1">
              <SelectTrigger className="min-w-32" size="sm">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent className="min-w-32">
                <SelectItem value="1">All Users</SelectItem>
                <SelectItem value="2">Active Users</SelectItem>
                <SelectItem value="3">Inactive Users</SelectItem>
              </SelectContent>
            </Select>
          </div> */}
          <DataGridColumnVisibility table={table}/>
        </div>
      </div>
    );
  };

  return (
    <DataGrid 
      columns={columns} 
      data={data} 
      rowSelection={true} 
      onRowSelectionChange={handleRowSelection}
      pagination={{ size: 10 }}
      sorting={[{ id: 'created', desc: true }]} 
      toolbar={<Toolbar />}
      layout={{ card: true }}
    />
  );
};

export { CurrentSessions };
