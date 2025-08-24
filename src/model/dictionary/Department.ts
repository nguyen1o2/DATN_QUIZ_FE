import IMoreUser from "./MoreUser";

export default interface IDepartment {
  _id: string;
  name: string;
  createdD: string;
  createdU: IMoreUser;
  updatedD?: string;
  updatedU?: IMoreUser;
}
