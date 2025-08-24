import IFeature from "./Features";
import IMoreUser from "./MoreUser";

export default interface IRole {
  index?: number;
  _id: string;
  name: string;
  createdD: string;
  createdU: IMoreUser;
  updatedD?: string;
  updatedU?: IMoreUser;
  features: Array<IFeature>;
}
