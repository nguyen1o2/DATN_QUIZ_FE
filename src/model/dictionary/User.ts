import IMoreUser from "./MoreUser";

export default interface IUser {
  index?: number;
  roles: Array<{
    _id: string;
    name: string;
  }>;
  subjects: Array<{
    _id: string;
    name: string;
  }>;
  active: boolean;
  logs: Array<string>;
  isAdmin: boolean;
  _id: string;
  email: string;
  firstN: string;
  lastN: string;
  department: {
    _id: string;
    name: string;
  };
  departmentN?: string;
  createdD: string;
  createdU: IMoreUser;
  name: string;
  id: string;
}
