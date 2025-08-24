import ISubject from "../Subject";
import IAnswer from "./Answer";
import IChaper from "./Chaper";
import ILevel from "./Level";
import IMoreUser from "./MoreUser";

export default interface IQuestionResponse {
  chapter: IChaper;
  createdD: string;
  createdU: IMoreUser;
  approvedU?: IMoreUser;
  approvedD?: string;
  level: ILevel;
  subject: ISubject;
  text: string;
  _id: string;
  approved: boolean;
  answers: Array<IAnswer>;
  checked?: boolean;
  remain?:boolean;
}
