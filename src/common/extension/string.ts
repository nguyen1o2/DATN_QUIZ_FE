/*
   eslint no-extend-native: ["error", { "exceptions": ["String"] }]
*/

// eslint-disable-next-line
interface String {
  formatText(...args: any[]): string;
  removeAccents(): string;
  getShortWord(): string;
}

String.prototype.formatText = function(...args) {
  let template = this.toString();
  for (let index = 0; index < args.length; index++) {
    const element = args[index];
    const textRegex = `\\{${index}\\}`;
    const regex = new RegExp(textRegex, "gi");
    template = template.replace(regex, element);
  }
  return template;
};

/**
* Mô tả : Lấy chữ cáu đầu tiên của từ
* Created by: Nguyễn Văn Nguyên - 2020605636
* Created date: 16:00 01/08/2025
*/
String.prototype.getShortWord = function() {
  const template = this.toString().removeAccents();
  const matches = template.match(/\b(\w)/g);
  let acronym = "";
  if (matches) {
    acronym = matches.join("");
  }
  return acronym;
};

/**
* Mô tả : Remove dấu trong từ
* Created by: Nguyễn Văn Nguyên - 2020605636
* Created date: 16:00 01/08/2025
*/
String.prototype.removeAccents = function() {
  let template = this.toString();
  const AccentsMap = [
    "aàảãáạăằẳẵắặâầẩẫấậ",
    "AÀẢÃÁẠĂẰẲẴẮẶÂẦẨẪẤẬ",
    "dđ",
    "DĐ",
    "eèẻẽéẹêềểễếệ",
    "EÈẺẼÉẸÊỀỂỄẾỆ",
    "iìỉĩíị",
    "IÌỈĨÍỊ",
    "oòỏõóọôồổỗốộơờởỡớợ",
    "OÒỎÕÓỌÔỒỔỖỐỘƠỜỞỠỚỢ",
    "uùủũúụưừửữứự",
    "UÙỦŨÚỤƯỪỬỮỨỰ",
    "yỳỷỹýỵ",
    "YỲỶỸÝỴ"
  ];
  for (let i = 0; i < AccentsMap.length; i++) {
    const re = new RegExp("[" + AccentsMap[i].substr(1) + "]", "g");
    const char = AccentsMap[i][0];
    template = template.replace(re, char);
  }
  return template;
};
