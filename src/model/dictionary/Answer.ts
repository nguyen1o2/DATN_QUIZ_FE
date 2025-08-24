export default interface IAnswer {
  id?: string;
  _id?: string;
  content: {
    content: unknown | null,
    text?: string,
  };
  isRight: boolean;
  text: string;
  createdD?: string;
  checked?: boolean;
}
