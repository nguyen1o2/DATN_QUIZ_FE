import ISubject from "../Subject";
import IMoreUser from "./MoreUser";
import IQuestionResponse from "./QuestionResponse";
import IStructureResponse from "./StructureResponse";

export default interface IExamResponse {
  _id: string;
  questions: Array<IQuestionResponse>;
  subject: ISubject;
  structure: IStructureResponse;
  code: string;
  createdU: IMoreUser;
  createdD: string;
  isEnd?: boolean;
}
