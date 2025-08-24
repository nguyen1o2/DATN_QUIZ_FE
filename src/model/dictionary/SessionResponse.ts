import ISubject from "../Subject";
import IExamResponse from "./ExamResponse";
import IMoreUser from "./MoreUser";
import IStudent from "./Student";
import ITeacher from "./Teacher";

export default interface ISessionResponse {
  codeSession?: string,
  _id: string;
  teachers: Array<ITeacher>;
  students: Array<IStudent>;
  state: {
    _id: number;
    name: string;
  };
  subject: ISubject;
  examD: string;
  examRoom: string;
  schoolYear: string;
  semester: string;
  group: string;
  exam: IExamResponse;
  createdD: string;
  createdU: IMoreUser;
  startedD: string;
}
