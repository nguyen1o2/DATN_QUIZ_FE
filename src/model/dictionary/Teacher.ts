import ISubject from "../Subject";

export default interface ITeacher {
  index?: number;
  _id: string;
  subjects: ISubject;
  email: string;
  firstN: string;
  lastN: string;
  department: unknown;
  createdD: string;
  createdU: string;
  name: string;
  active: boolean;
  isAdmin: boolean;
}
