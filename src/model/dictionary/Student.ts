import IExamResponse from "./ExamResponse";
import IFinger from "./FingerResponse";

export default interface IStudent {
  index?: number;
  _id?: string;
  fingers?: Array<IFinger>;
  code: string;
  firstN: string;
  lastN: string;
  date?: string;
  classN: string;
  createdU?: string;
  createdD?: string;
  approved?: boolean;
  exam?: IExamResponse
}
