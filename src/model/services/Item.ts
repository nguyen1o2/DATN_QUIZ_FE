import IChaper from "../dictionary/Chaper";
import IFeature from "../Feature";

type Createder = {
    email: string,
    firstN: string,
    _id: string,
}
export default interface IItem {
  createdD: string;
  createdU: Createder;
  features: Array<IFeature>;
  name: string;
  updatedD: string;
  updatedU: Createder;
  users: Array<unknown>;
  _id: string;
  code?: string;
  chapters?: Array<IChaper>;
  credits?: number;
}
