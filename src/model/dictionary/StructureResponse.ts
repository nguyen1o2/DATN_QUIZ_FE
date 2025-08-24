import ISubject from "src/model/Subject";
import IMoreUser from "src/model/dictionary/MoreUser";

export default interface IStructureResponse {
  _id: string;
  subject: ISubject;
  code: string;
  time: number; // phút
  advanceMode: boolean;
  settings: Record<
    string,
    {
      quantity: number;
      scores: number;
    }
  >;
  createdD: string;
  createdU: IMoreUser;
  approved?: boolean;
}
