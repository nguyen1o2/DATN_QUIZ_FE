import IChaper from "./dictionary/Chaper";
import IMoreUser from "./dictionary/MoreUser";

export default interface ISubject {
  _id: string;
  code?: string;
  index: number;
  name: string;
  createrName: string;
  createdD: string;
  updateName: string;
  updateDate: string;
  updatedD?: string;
  chapters: Array<IChaper>;
  credits?: number;
  createdU?: IMoreUser;
  updatedU?: IMoreUser;
}
