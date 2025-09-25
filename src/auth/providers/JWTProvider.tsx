/* eslint-disable no-unused-vars */
import axios, { AxiosResponse } from 'axios';
import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
  useCallback,
  useState
} from 'react';

import * as authHelper from '../_helpers';
import {
  Department,
  ISession,
  Role,
  User,
  IBillingComponent,
  IBillingPlan,
  type AuthModel,
  type UserModel
} from '@/auth';
import { ApiResponse } from '@/types/api';
import {
  FORGOT_PASSWORD_URL,
  VERIFY_EMAIL_URL,
  GET_USER_URL,
  LOGIN_URL,
  REGISTER_URL,
  CHANGE_PASSWORD_URL,
  COMMON_DEPARTMEN,
  COMMON_ROLES,
  COMMON_USER,
  COMMON_SESSION,
  COMMON_PRODUCTS_LIST,
  COMMON_SUB_PRODUCTS_LIST,
  COMMON_BILL_COMPONENT_LIST,
  COMMON_COMPANY,
  COMMON_USER_INTEGRATION,
  COMMON_BILL_PLAN,
  COMMON_BILL_PLAN_BY_ID
} from '@/config/api';

interface AuthContextProps {
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  auth: AuthModel | undefined;
  saveAuth: (auth: AuthModel | undefined) => void;
  currentUser: UserModel | undefined;
  setCurrentUser: Dispatch<SetStateAction<UserModel | undefined>>;
  department: Department[] | undefined;
  setDepartment: Dispatch<SetStateAction<Department[] | undefined>>;
  roles: Role[] | undefined;
  allUsers: User[] | undefined;
  setAllUsers: Dispatch<SetStateAction<User[] | undefined>>;
  setRoles: Dispatch<SetStateAction<Role[] | undefined>>;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  mode: 'create' | 'edit';
  setMode: Dispatch<SetStateAction<'create' | 'edit'>>;
  dataTemp: any | undefined;
  setDataTemp: Dispatch<SetStateAction<any | undefined>>;
  session: ISession[] | undefined;
  setSession: Dispatch<SetStateAction<ISession[] | undefined>>;
  products: any[] | undefined;
  setProducts: Dispatch<SetStateAction<any[] | undefined>>;
  subProducts: any[] | undefined;
  billingComponent: any[] | undefined;
  integrations: any[] | undefined;
  setIntegrations: Dispatch<SetStateAction<any[] | undefined>>;
  setBillingComponent: Dispatch<SetStateAction<any[] | undefined>>;
  setSubProducts: Dispatch<SetStateAction<any[] | undefined>>;
  billingPlan: any[] | undefined;
  setBillingPlan: Dispatch<SetStateAction<any[] | undefined>>;
  setState: Dispatch<SetStateAction<any>>;
  state: any;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle?: () => Promise<void>;
  loginWithFacebook?: () => Promise<void>;
  loginWithGithub?: () => Promise<void>;
  register: (email: string, password: string, password_confirmation: string) => Promise<void>;
  requestPasswordResetLink: (email: string) => Promise<ApiResponse<boolean>>;
  sendPasswordResetLink: (email: string, link: string) => Promise<ApiResponse<boolean>>;
  changePassword: (
    email: string,
    token: string,
    password: string,
    password_confirmation: string
  ) => Promise<void>;
  getUser: () => Promise<AxiosResponse<any>>;
  getDepartments: () => Promise<AxiosResponse<any>>;
  getRoles: () => Promise<AxiosResponse<any>>;
  getAllUsers: () => Promise<AxiosResponse<any>>;
  getSession: () => Promise<AxiosResponse<any>>;
  getProducts: () => Promise<AxiosResponse<any>>;
  getSubProducts: (param: any) => Promise<AxiosResponse<any>>;
  getBillingComponent: () => Promise<AxiosResponse<any>>;
  getCompany: (param: string) => Promise<AxiosResponse<any>>;
  getBillingPlan: () => Promise<AxiosResponse<any>>;
  getIntegrations: () => Promise<AxiosResponse<any>>;
  logout: () => void;
  verify: () => Promise<void>;
  billingPlans: IBillingPlan[] | undefined;
  updateBillingPlan: (
    id: string,
    data: Partial<IBillingPlan>
  ) => Promise<AxiosResponse<ApiResponse<IBillingPlan>>>;
  createBillingPlan: (
    data: Partial<IBillingPlan>
  ) => Promise<AxiosResponse<ApiResponse<IBillingPlan>>>;
}

const AuthContext = createContext<AuthContextProps | null>(null);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<AuthModel | undefined>(authHelper.getAuth());
  const [currentUser, setCurrentUser] = useState<UserModel | undefined>();
  const [department, setDepartment] = useState<Department[] | undefined>();
  const [roles, setRoles] = useState<Role[] | undefined>();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'create' | 'edit'>('create');
  const [dataTemp, setDataTemp] = useState<any | undefined>();
  const [allUsers, setAllUsers] = useState<User[] | undefined>();
  const [session, setSession] = useState<ISession[] | undefined>();
  const [products, setProducts] = useState<any[] | undefined>();
  const [subProducts, setSubProducts] = useState<any[] | undefined>();
  // const [billingComponent, setBillingComponent] = useState<any[] | undefined>();
  const [billingPlan, setBillingPlan] = useState<any[] | undefined>();
  const [integrations, setIntegrations] = useState<any[] | undefined>();
  const [state, setState] = useState<any>();
  const [billingPlans, setBillingPlans] = useState<IBillingPlan[] | undefined>();
  const [billingComponent, setBillingComponent] = useState<IBillingComponent[] | undefined>();

  const verify = async () => {
    if (auth) {
      try {
        const { data: user } = await getUser();
        await getRoles();
        await getDepartments();
        await getSession();
        await getProducts();
        await getBillingComponent();
        await getBillingPlan();
        await getIntegrations();
        setCurrentUser(user?.data);
      } catch {
        saveAuth(undefined);
        setCurrentUser(undefined);
      }
    }
  };

  const saveAuth = (auth: AuthModel | undefined) => {
    setAuth(auth);
    if (auth) {
      authHelper.setAuth(auth);
    } else {
      authHelper.removeAuth();
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const { data: auth } = await axios.post<ApiResponse<AuthModel | undefined>>(LOGIN_URL, {
        email,
        passHash: password
      });
      saveAuth(auth.data);
      const { data: user } = await getUser();
      setCurrentUser(user?.data);
    } catch (error) {
      saveAuth(undefined);
      throw new Error(`Error ${error}`);
    }
  };

  const register = async (email: string, password: string, password_confirmation: string) => {
    try {
      const { data: auth } = await axios.post(REGISTER_URL, {
        email,
        password,
        password_confirmation
      });
      saveAuth(auth);
      const { data: user } = await getUser();
      setCurrentUser(user?.data);
    } catch (error) {
      saveAuth(undefined);
      throw new Error(`Error ${error}`);
    }
  };

  const requestPasswordResetLink = async (email: string) => {
    const { data } = await axios.get<ApiResponse<boolean>>(FORGOT_PASSWORD_URL + email);
    return data;
  };

  const sendPasswordResetLink = async (email: string, link: string) => {
    const { data } = await axios.post<ApiResponse<boolean>>(VERIFY_EMAIL_URL, {
      email,
      link
    });
    return data;
  };

  const changePassword = async (
    email: string,
    token: string,
    password: string,
    password_confirmation: string
  ) => {
    await axios.put(
      CHANGE_PASSWORD_URL,
      {
        email,
        token,
        password,
        password_confirmation
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  };

  const getUser = async () => {
    return await axios.get<ApiResponse<UserModel>>(GET_USER_URL);
  };

  const getDepartments = async () => {
    const res = await axios.get<ApiResponse<Department[]>>(COMMON_DEPARTMEN);
    if (res?.data && setDepartment) {
      setDepartment(res.data.data);
    }
    return res;
  };

  const getRoles = async () => {
    const response = await axios.get<ApiResponse<Role[]>>(COMMON_ROLES);
    if (response?.data) {
      setRoles(response?.data?.data);
    }
    return response;
  };
  const getSession = async () => {
    const response = await axios.get<ApiResponse<ISession[]>>(COMMON_SESSION);
    if (response?.data) {
      setSession(response?.data?.data);
    }
    return response;
  };

  const getAllUsers = async () => {
    const res = await axios.get<ApiResponse<User[]>>(COMMON_USER);
    if (res?.data && setAllUsers) {
      setAllUsers(res.data.data as User[]);
    }
    return res;
  };

  const getProducts = async () => {
    const res = await axios.get<ApiResponse<any[]>>(COMMON_PRODUCTS_LIST);
    if (res?.data && setProducts) {
      setProducts(res.data.data);
    }
    return res;
  };

  const getSubProducts = async (param: any) => {
    if (!param) {
      setSubProducts([]);
    }
    const res = await axios.get<ApiResponse<any[]>>(`${COMMON_SUB_PRODUCTS_LIST}/${param}`);
    //  console.log("=====", res);
    if (res?.data && setSubProducts) {
      //  console.log("xxxxxxx",res.data);
      setSubProducts(res.data.data);
    } else {
      setSubProducts([]);
    }
    return res;
  };

  const getBillingComponent = async () => {
    const res = await axios.get<ApiResponse<any[]>>(COMMON_BILL_COMPONENT_LIST);
    if (res?.data && setBillingComponent) {
      setBillingComponent(res.data.data);
    }
    return res;
  };

  const getBillingPlans = useCallback(async () => {
    if (!auth) return;
    try {
      const res = await axios.get<ApiResponse<IBillingPlan[]>>(COMMON_BILL_PLAN, {
        headers: { Authorization: `Bearer ${auth.access_token}` }
      });
      setBillingPlans(res.data.data || []);
    } catch (error) {
      console.error('Gagal mengambil billing plans:', error);
      setBillingPlans([]);
    }
  }, [auth]);

  // const getBillingComponent = useCallback(async () => {
  //   if (!auth) return;
  //   try {
  //     const res = await axios.get<ApiResponse<IBillingComponent[]>>(COMMON_BILL_COMPONENT_LIST, {
  //       headers: { Authorization: `Bearer ${auth.access_token}` }
  //     });
  //     setBillingComponent(res.data.data || []);
  //   } catch (error) {
  //     console.error('Gagal mengambil billing components:', error);
  //     setBillingComponent([]);
  //   }
  // }, [auth]);

  const fetchInitialData = useCallback(async () => {
    if (!auth) return;
    try {
      const userResponse = await axios.get<ApiResponse<UserModel>>(GET_USER_URL, {
        headers: { Authorization: `Bearer ${auth.access_token}` }
      });
      setCurrentUser(userResponse.data.data);
      await Promise.all([getBillingPlans(), getBillingComponent()]);
    } catch (error) {
      console.error('Gagal mengambil data awal', error);
      logout();
    }
  }, [auth, getBillingPlans, getBillingComponent]);

  const createBillingPlan = async (data: Partial<IBillingPlan>) => {
    const response = await axios.post<ApiResponse<IBillingPlan>>(COMMON_BILL_PLAN, data, {
      headers: { Authorization: `Bearer ${auth?.access_token}` }
    });
    await getBillingPlans();
    return response;
  };

  const updateBillingPlan = async (id: string, data: Partial<IBillingPlan>) => {
    const response = await axios.put<ApiResponse<IBillingPlan>>(COMMON_BILL_PLAN_BY_ID(id), data, {
      headers: { Authorization: `Bearer ${auth?.access_token}` }
    });
    await getBillingPlans();
    return response;
  };

  const getCompany = async (param: string) => {
    const payload = {
      name: param
    };

    const res = await axios.post<ApiResponse<any[]>>(
      COMMON_COMPANY,
      payload // <-- ini akan dikirim sebagai body
    );

    return res;
  };

  const getBillingPlan = async () => {
    const res = await axios.get<ApiResponse<any[]>>(COMMON_BILL_PLAN);
    if (res?.data && setBillingPlan) {
      setBillingPlan(res.data.data);
    }
    return res;
  };

  const getIntegrations = async () => {
    const res = await axios.get<ApiResponse<any[]>>(COMMON_USER_INTEGRATION);
    if (res?.data && setIntegrations) {
      setIntegrations(res.data.data);
    }
    return res;
  };

  const logout = () => {
    saveAuth(undefined);
    setCurrentUser(undefined);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        setLoading,
        auth,
        saveAuth,
        currentUser,
        setCurrentUser,
        department,
        setDepartment,
        roles,
        setRoles,
        allUsers,
        setAllUsers,
        open,
        setOpen,
        mode,
        setMode,
        dataTemp,
        setDataTemp,
        session,
        setSession,
        products,
        setProducts,
        getProducts,
        subProducts,
        setSubProducts,
        billingComponent,
        setBillingComponent,
        billingPlan,
        integrations,
        setIntegrations,
        setBillingPlan,
        setState,
        state,
        getBillingPlan,
        getCompany,
        updateBillingPlan,
        createBillingPlan,
        getBillingComponent,
        getSubProducts,
        login,
        register,
        requestPasswordResetLink,
        sendPasswordResetLink,
        changePassword,
        getUser,
        getDepartments,
        getRoles,
        getAllUsers,
        getSession,
        getIntegrations,
        logout,
        verify,
        billingPlans,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
