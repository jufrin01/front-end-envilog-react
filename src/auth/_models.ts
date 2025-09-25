export interface AuthModel {
  access_token: string;
  refreshToken?: string;
  api_token: string;
}
// create interface

export interface Product {
  id: string;
  productCode: string;
  productName: string;
  productLogo: string | null;
  productLink: string | null;
  isActive: number;
  createdDate: Date;
  createdBy: string;
}

export interface Department {
  id: string;
  companyId: string;
  description: string;
  users: string[];
  name: string;
  isActive: number;
  createdBy: string;
  createdDate: Date; // Note: You might want to use a specific date type like Date or a library like moment.js
}

export interface Role {
  id: string;
  roleCode: string;
  roleName: string;
  description: string;
}

export interface User {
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

export interface UserModel {
  personalInfo: {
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
  };
  company: {
    isActive: number;
    createdDate: string;
    createdBy: string;
    id: string;
    name: string;
    email: string;
    country: string;
    address: string;
    type: string;
    tax: string;
    nib: string | null;
    isVerified: number;
  };
  department: Department[];
  roles: {
    id: string;
    roleCode: string;
    roleName: string;
    description: string;
  };

  product: Product[];
}

export interface ISession {
  id: string;
  userId: string;
  companyId: string;
  ipAddress: string;
  userAgent: string;
  created: Date;
}

// create interface billing component

export interface IBillingComponent {
  id: string;
  code: string;
  name: string;
  description: string;
  productId: string;
  subProductId: string;
  pricingType: string;
  unit: string;
  defaultPrice: number;
  currency: string;
  isActive: number;
  createdAt: Date;
  updatedAt: Date;
  product: Product;
  subProduct: ISubProduct;
}

// export interface billing plan

// --- Interface yang Diperbarui ---
export interface IBillingPlan {
  id: string;
  customerId: string;
  name: string;
  startDate: Date;
  endDate: Date;
  billingFrequency: string;
  isActive: number;
  createdAt: Date;
  updatedAt: Date;
  // Ditambahkan: Properti untuk menampung daftar komponen
  components?: IBillingPlanComponent[];
}

// export interface billing plan component

export interface IBillingPlanComponent {
  id: string;
  billingPlanId: string;
  billingComponentId: string;
  customPrice: number;
  customCurrency: string;
  quota: number;
  unit: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  // Properti opsional untuk menampung detail komponen saat digabungkan
  billingComponent?: IBillingComponent;
}
// export interface billing event

export interface IBillingEvent {
  id: string;
  customerId: string;
  customerCode: string;
  billingPlanId: string;
  billingComponentId: string;
  usageAmount: number;
  unit: string;
  eventDate: Date;
  invoiceId: string;
  status: string;
  createdAt: Date;
}

// export interface invoice

export interface IInvoice {
  id: string;
  customerId: string;
  billingPlanId: string;
  periodStart: Date;
  periodEnd: Date;
  totalAmount: number;
  status: string;
  dueDate: Date;
  createdAt: Date;
}

// export interdace payment

export interface IPayment {
  id: string;
  invoiceId: string;
  amount: number;
  paymentDate: Date;
  paymentMethod: string;
  status: string;
  createdAt: Date;
}

export interface ISubProduct {
  id: string;
  parentProductCode: string;
  productCode: string;
  productName: string;
  isActive: number;
  createdDate: Date;
  createdBy: string;
}


