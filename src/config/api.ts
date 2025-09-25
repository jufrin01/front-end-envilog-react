const API_URL = () => {
        console.log(import.meta.env.VITE_APP_MODE);

    switch (import.meta.env.VITE_APP_MODE) {
        case "DEV":
            return import.meta.env.VITE_APP_API_URL_DEV;
        case "PROD":
            return import.meta.env.VITE_APP_API_URL_PROD;
        case "LOCAL":
            return import.meta.env.VITE_APP_API_URL_LOCAL;
        default:
            break;
    }
}
export const COMMON = `${API_URL()}/common`;
// TERMS AND CONDITIONS
export const TERMS_AND_CONDITIONS_URL = `${COMMON}/term-documents/new`;
// AUTH
export const LOGIN_URL = `${COMMON}/auth/login`;
export const REGISTER_URL = `${COMMON}/auth/register`;
export const RESET_PASSWORD_URL = `${API_URL()}/reset-password`;
export const GET_USER_URL = `${COMMON}/users`;
export const FORGOT_PASSWORD_URL =`${COMMON}/users/exists/`;
export const VERIFY_EMAIL_URL = `${COMMON}/auth/send-verify`;
export const COMMON_ADD_USER = `${COMMON}/auth/add-user-account`;
export const COMMON_UPDATE_USER = `${COMMON}/auth/update-user-account`;
export const CHANGE_PASSWORD_URL = `${COMMON}/auth/change-password`;
export const COMMON_CHECK_MAIL = `${COMMON}/company/exists?email=`;
export const COMMON_CHECK_MAIL_NPWP = `${COMMON}/company/exists/npwp?npwp=`;
export const COMMON_CHECK_MAIL_NIB = `${COMMON}/company/exists/nib?nib=`;
export const COMMON_CHECK_MAIL_USER = `${COMMON}/users/exists/`;
export const COMMON_USER = `${COMMON}/users/all`;
export const COMMON_VERIFY_USER_TOKEN = `${COMMON}/users/verify`;
export const COMMON_PRODUCTS_LIST = `${COMMON}/products`;
export const COMMON_SUB_PRODUCTS_LIST = `${COMMON}/subproducts`;
export const COMMON_DEPARTMEN = `${COMMON}/departments`;
export const COMMON_ROLES = `${COMMON}/roles`;
export const COMMON_SESSION = `${COMMON}/session/company`;
export const COMMON_COMPANY = `${COMMON}/company/search?page=0&size=10&sort=name,asc`;
export const COMMON_USER_INTEGRATION = `${COMMON}/user-integrations`;

export const COMMON_BILL_COMPONENT_SAVE = `${COMMON}/billing-component/save`;
export const COMMON_BILL_COMPONENT_LIST = `${COMMON}/billing-component`;

export const COMMON_BILL_PLAN = `${COMMON}/billing-plan`;
export const COMMON_BILL_PLAN_BY_ID = (id: string) => `${COMMON}/billing-plan/${id}`;
