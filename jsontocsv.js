import * as jj from "./output.json";

const data = jj.default;
let res = "";
res = "Term,Definition";
for (const item of data) {
  console.log(item);
  res += `${item.text},${item.content}\n`;
}

Bun.write("output.csv", res);
