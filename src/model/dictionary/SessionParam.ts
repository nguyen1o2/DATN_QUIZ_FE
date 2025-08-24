export default interface ISessionParam {
  subject: string;
  examD: string;
  examRoom: string;
  schoolYear: string;
  exam: string;
  group: string;
  semester: number;
  students: Array<{
    code: string;
    firstN: string;
    lastN: string;
    classN: string;
  }>;
  teachers: Array<string>;
}
