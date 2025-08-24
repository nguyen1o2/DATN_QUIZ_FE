import IFinger from "../dictionary/FingerResponse";

export default interface StudentResponse {
  _id: string;
  code: string;
  classN: string;
  firstN: string;
  lastN: string;
  createdD: string;
  fingers: Array<IFinger | null>;
  createdU: {
    _id: string;
    email: string;
    name: string;
    id: string;
  };
}
