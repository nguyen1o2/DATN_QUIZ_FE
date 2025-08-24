export default interface IUserUpdate {
  roles: Array<string>;
  subjects: Array<string>;
  active: boolean;
  logs: Array<string>;
  isAdmin: boolean;
  _id: string;
  email: string;
  firstN: string;
  lastN: string;
  department: string;
  name: string;
  id: string;
}
