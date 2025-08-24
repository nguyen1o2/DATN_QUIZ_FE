export default interface IStudentResponseImport {
  items: Array<{
    classN: string;
    code: string;
    firstN: string;
    lastN: string;
  }>;
  message: string;
}
