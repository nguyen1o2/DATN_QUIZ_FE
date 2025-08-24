export default interface IQuestionParam {
  _id?: string;
  subject: string;
  chapter: string;
  level: number;
  content: {
    ops: Array<{
      insert: any;
    }>,
    text?: string,
  };
  text: string;
  answers: Array<{
    content: any;
    text: string;
    isRight: boolean
  }>;
}
