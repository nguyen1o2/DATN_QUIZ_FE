export default interface AddAccountParam {
  email: string;
  firstN: string;
  lastN: string;
  password: string;
  confirmPassword: string;
  roles: Array<string>;
  subjects: Array<string>;
  department: string;
}
