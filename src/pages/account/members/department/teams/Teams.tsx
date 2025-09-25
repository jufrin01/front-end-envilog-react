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
import { Department, useAuthContext, User } from '@/auth';
import { useApi } from '@/hooks';
import { COMMON_DEPARTMEN } from '@/config/api';
import { CommonAvatar, CommonAvatars } from '@/partials/common';
import { getInitials, getRandomTailwindBg } from '@/utils';

interface IColumnFilterProps<TData, TValue> {
  column: Column<TData, TValue>;
}



const Teams = () => {
  const { department, getDepartments, getAllUsers,currentUser, allUsers, open, setOpen, mode, setMode , setDataTemp} = useAuthContext();
  const { request } = useApi();

  useEffect(() => {
  getDepartments()
  getAllUsers()
}, []);

  const storageFilterId = 'teams-filter';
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
  console.log('team', mode);

  const handleEdit = (row: any) => {
    setDataTemp(row);
    if (setMode && setOpen) {
      setMode('edit');
      setOpen(!open);
    }
  };

  const handleDelete = async (row: any) => {
      //  console.log('row', row);
    try {
      if (!row?.id) throw new Error('Invalid row data');
      await request(`${COMMON_DEPARTMEN}/${row.id}`, { method: 'DELETE' });
      toast.success('Department deleted successfully');
      await getDepartments();
    } catch (error) {
      toast.error('Failed to delete department');
      console.error('Error occurred while deleting department', error);
    }
  };


  const columns = useMemo<ColumnDef<Department>[]>(() => {
    const baseColumns: ColumnDef<Department>[] = [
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
        id: 'department',
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Department"
            filter={<ColumnInputFilter column={column} />}
            column={column}
          />
        ),
        enableSorting: true,
        filterFn: (row, columnId, filterValue) => {
          const team = row.original.name; // Access the original row data
          const nameMatch = team?.toLowerCase().includes(filterValue.toLowerCase());
          const descriptionMatch = row.original.description
            ?.toLowerCase()
            .includes(filterValue.toLowerCase());

          return nameMatch || descriptionMatch;
        },
        cell: (info) => {
          return (
            <div className="flex flex-col gap-2">
              <span className="leading-none font-medium text-sm text-gray-900 hover:text-success">
                {info.row.original?.name}
              </span>
              <span className="text-2sm text-gray-700 font-normal leading-3">
                {info.row.original?.description}
              </span>
            </div>
          );
        },
        meta: {
          headerClassName: 'min-w-[350px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      },
      {
        accessorFn: (row) => row.users,
        id: 'users',
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Members"
            filter={<ColumnInputFilter column={column} />}
            column={column}
          />
        ),
        enableSorting: true,
        // filterFn: (row, columnId, filterValue) => {
        //   const team = row.original.name; // Access the original row data
        //   const nameMatch = team?.toLowerCase().includes(filterValue.toLowerCase());
        //   const descriptionMatch = row.original.description
        //     ?.toLowerCase()
        //     .includes(filterValue.toLowerCase());

        //   return nameMatch || descriptionMatch;
        // },
        cell: (info) => {
          // convert user id with

          let users: User[] = [];
          if (info?.row?.original?.users?.length > 0) {
            let user: User = {} as User;
            users = info.row.original.users.map((id: string) => {
              user = allUsers?.find((u: User) => u.id === id) as User;
              return user;
            });
          }
         //  console.log('users', users);
          return (
            <div className="flex flex-col gap-2">
              <CommonAvatars 
                size="size-10"
                
                group={users?.map((user: User) => ({
                  fallback: getInitials(user?.name),
                  variant: 'text-primary-inverse text-xs ring-primary-light bg-primary cursor-pointer',
                }))}
              />
            </div>
          );
        }
      },
      {
        accessorFn: (row) => row.isActive,
        id: 'isActive',
        header: ({ column }) => <DataGridColumnHeader title="Status" column={column} />,
        enableSorting: true,
        cell: (info) => (
          <span
            className={`badge badge-pill badge-outline ${info.row.original.isActive ? 'badge-success' : 'badge-danger'} gap-1 items-center`}
          >
            <span
              className={`badge badge-dot size-1.5 ${info.row.original.isActive ? 'badge-success' : 'badge-danger'}`}
            ></span>
            {info.row.original.isActive ? 'Active' : 'Inactive'}
          </span>
        ),
        meta: {
          headerClassName: 'min-w-[120px]'
        }
      },
      {
        accessorFn: (row) => new Date(row.createdDate).toLocaleString(),
        id: 'lastModified',
        enableSorting: true,
        header: ({ column }) => <DataGridColumnHeader title="Last Modified" column={column} />,
        cell: (info) => info.getValue(),
        meta: {
          headerTitle: 'Last Modified',
          headerClassName: 'w-[200px]',
          cellClassName: 'text-gray-700 font-normal'
        }
      }
    ];

    // Tambahkan tombol edit dan delete hanya jika user adalah admin
    if (currentUser?.roles.roleCode == 'ADMIN') {
      baseColumns.push(
        {
          id: 'edit',
          header: () => '',
          enableSorting: false,
          cell: ({ row }) => (
            <button
              className="btn btn-sm btn-icon btn-clear btn-primary"
              onClick={() => {
                handleEdit(row?.original);
              }}
            >
              <KeenIcon icon="notepad-edit" />
            </button>
          ),
          meta: {
            headerClassName: 'w-[60px]'
          }
        },
        {
          id: 'delete',
          header: () => '',
          enableSorting: false,
          cell: ({ row }) => (
            <button
              className="btn btn-sm btn-icon btn-clear btn-danger"
              onClick={() => handleDelete(row?.original)}
            >
              <KeenIcon icon="trash" />
            </button>
          ),
          meta: {
            headerClassName: 'w-[60px]'
          }
        }
      );
    }

    return baseColumns;
  }, [department]);


  // Memoize the team data
  // const data: Department[] = useMemo(() => department, []);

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
    if (!searchTerm) return department; // If no search term, return full data

    return department?.filter(
      (team) =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, department, open]);

  const handleRowSelection = (state: RowSelectionState) => {
    const selectedRowIds = Object.keys(state);

    // Ambil data item terpilih lengkap (id dan name)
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
           //  console.log('🚮 Deleting these IDs:', selectedIds);
            // TODO: panggil fungsi delete dari backend pakai selectedIds
            deleteIds(selectedIds);
          }
        }
      });
    }
  };
  // deleteIDS
  const deleteIds = async (ids: string[]) => {
      //  console.log('🚮 Deleting these IDs:', ids);
    // TODO: panggil fungsi delete dari backend pakai selectedIds
    try {
      if (ids.length === 0) throw new Error('Invalid row data');
      await request(`${COMMON_DEPARTMEN}/${ids}`, { method: 'DELETE' });
      toast.success('Department deleted successfully');
      await getDepartments();
    } catch (error) {
      toast.error('Failed to delete department');
      console.error('Error occurred while deleting department', error);
    }
  };

  const Toolbar = () => {
    const { table } = useDataGrid();

    return (
      <div className="card-header flex-wrap px-5 py-5 border-b-0">
        <h3 className="card-title">Department</h3>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex gap-6">
            <div className="relative">
              <KeenIcon
                icon="magnifier"
                className="leading-none text-md text-gray-500 absolute top-1/2 start-0 -translate-y-1/2 ms-3"
              />
              <input
                type="text"
                placeholder="Search Teams"
                className="input input-sm ps-8"
                value={(table.getColumn('department')?.getFilterValue() as string) ?? ''}
                onChange={(event) =>
                  table.getColumn('department')?.setFilterValue(event.target.value)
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
      sorting={[{ id: 'department', desc: false }]}
      toolbar={<Toolbar />}
      layout={{ card: true }}
    />
  );
};

export { Teams };
