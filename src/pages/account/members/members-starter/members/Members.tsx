/* eslint-disable prettier/prettier */
import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/i18n';
import { getInitials, toAbsoluteUrl } from '@/utils';
import { Column, ColumnDef, RowSelectionState } from '@tanstack/react-table';
import {
  DataGrid,
  DataGridColumnHeader,
  DataGridColumnVisibility,
  DataGridRowSelect,
  DataGridRowSelectAll,
  KeenIcon,
  useDataGrid,
  Menu,
  MenuItem,
  MenuToggle
} from '@/components';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { DropdownCard1 } from '@/partials/dropdowns/general';
import { useAuthContext, User } from '@/auth';
import { IMembersData } from './MembersData';
import { CommonAvatar } from '@/partials/common';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}

const Members = () => {
  const { isRTL } = useLanguage();
  const storageFilterId = 'members-filter';
  const { allUsers, setMode, getAllUsers , setOpen, setDataTemp, roles, currentUser } = useAuthContext();

  useEffect(() => {
    getAllUsers();
  },[])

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




  const columns = useMemo<ColumnDef<IMembersData>[]>(() => {
  const baseColumns: ColumnDef<IMembersData, any>[] = [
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
        cell: (info) => (
          <div className="flex items-center gap-2.5">
            <div className="shrink-0">
              <CommonAvatar
                className={`bg-primary text-white text-sm ring-2 ring-white rounded-full size-9 flex items-center justify-center font-semibold overflow-hidden`}
                fallback={getInitials(info.row.original.name ?? 'Anonymous')}
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <a
                className="leading-none font-medium text-sm text-gray-900 hover:text-primary"
                href="#"
              >
                {info.row.original.name}
              </a>
              <span className="text-2sm text-gray-700 font-normal">0 tasks</span>
            </div>
          </div>
        ),
        meta: {
          headerClassName: 'min-w-[300px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      },
      {
        accessorFn: (row) => row.email,
        id: 'email',
        header: ({ column }) => <DataGridColumnHeader title="Email" column={column} />,
        enableSorting: true,
        cell: (info) => (
          <div className="flex flex-wrap gap-2.5 mb-2">
            <span className="text-2sm text-gray-700 font-normal">{info.row.original.email}</span>
          </div>
        ),
        meta: {
          headerClassName: 'min-w-[165px]'
        }
      },
      {
        accessorFn: (row) => row.rolesId,
        id: 'rolesId',
        header: ({ column }) => <DataGridColumnHeader title="Roles" column={column} />,
        enableSorting: true,
        cell: (info) => {
          return (
            <div className="flex flex-wrap gap-2.5 mb-2">
              <span className="text-2sm text-gray-700 font-normal">
                {roles?.find((role) => role.id === info.row.original.rolesId)?.roleName}
              </span>
            </div>
          );
        },
        meta: {
          headerClassName: 'min-w-[165px]'
        }
      },
      {
        accessorFn: (row) => row.isVerified,
        id: 'isVerified',
        header: ({ column }) => <DataGridColumnHeader title="Verified" column={column} />,
        enableSorting: true,
        cell: (info) => (
          <span
            className={`badge badge-sm badge-outline ${info.row.original.isVerified ? 'badge-success' : 'badge-warning'}`}
          >
            {info.row.original.isVerified ? 'Verified' : 'Not Verified'}
          </span>
        ),
        meta: {
          headerClassName: 'min-w-[100px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      },
      {
        accessorFn: (row) => row.isActive,
        id: 'isActive',
        header: ({ column }) => <DataGridColumnHeader title="Active" column={column} />,
        enableSorting: true,
        cell: (info) => (
          <span
            className={`badge badge-sm badge-outline ${info.row.original.isActive === 1 ? 'badge-success' : 'badge-danger'}`}
          >
            {info.row.original.isActive === 1 ? 'Active' : 'Inactive'}
          </span>
        ),
        meta: {
          headerClassName: 'min-w-[100px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      },
      {
        accessorFn: (row) => row.createdDate,
        id: 'createdDate',
        header: ({ column }) => <DataGridColumnHeader title="Created Date" column={column} />,
        enableSorting: true,
        cell: (info) => {
          const date = new Date(info.row.original.createdDate);
          return date.toLocaleString();
        },
        meta: {
          headerTitle: 'Recent activity',
          headerClassName: 'min-w-[165px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      }
    ];

  if (currentUser?.roles?.roleCode === 'ADMIN') {
    baseColumns.push({
      id: 'edit',
      header: () => '',
      enableSorting: false,
      cell: ({ row }) => (
        <button
          className="btn btn-sm btn-icon btn-clear btn-primary"
          onClick={() => {
            setMode('edit');
            setOpen(true);
            setDataTemp(row?.original);
          }}
        >
          <KeenIcon icon="notepad-edit" />
        </button>
      ),
      meta: {
        headerClassName: 'w-[30px]'
      }
    });
  }

  return baseColumns;
}, [isRTL, currentUser, setOpen, setMode, setDataTemp, allUsers]);

  // Memoize the team data
  const data: IMembersData[] = useMemo(() => allUsers ?? [], [open, allUsers]);

  // Initialize search term from localStorage if available
  const [searchTerm, setSearchTerm] = useState(() => {
    return localStorage.getItem(storageFilterId) || '';
  });

  // Update localStorage whenever the search term changes
  useEffect(() => {
    localStorage.setItem(storageFilterId, searchTerm);
  }, [searchTerm]);

  // Filtered data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm) return data; // If no search term, return full data

    return data.filter(
      (member) =>
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, data]);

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
      <div className="card-header px-5 py-5 border-b-0 flex-wrap gap-2">
        <h3 className="card-title">Team Members</h3>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <KeenIcon
              icon="magnifier"
              className="leading-none text-md text-gray-500 absolute top-1/2 start-0 -translate-y-1/2 ms-3"
            />
            <input
              type="text"
              placeholder="Search Members"
              className="input input-sm ps-8"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} // Update search term
            />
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
            <span className="switch-label order-1">Active Users</span>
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
      onRowSelectionChange={handleRowSelection}
      pagination={{ size: 10 }}
      sorting={[{ id: 'createdDate', desc: true }]}
      toolbar={<Toolbar />}
      layout={{ card: true }}
    />
  );
};

export { Members };
