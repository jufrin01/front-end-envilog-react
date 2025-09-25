interface IMember {
  avatar: string;
  name: string;
  tasks: string;
}

interface ILocation {
  name: string;
  flag: string;
}

interface IStatus {
  label: string;
  variant: string;
}

export interface IMembersData {
  isActive: number;
  createdDate: string;
  createdBy: string;
  id: string;
  name: string;
  email: string;
  companyId: string;
  rolesId: string;
  isVerified: number;
  status: number;
}

