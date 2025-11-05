import * as Cheerio from "cheerio";

const payload = await fetch("https://www.realestatedefinition.com/glossary");
const el = Cheerio.load(await payload.text());

const containers = el("body").find("div.grid.grid-cols-1");

console.log(containers.length);

let vocabs = [];
for (const container of containers) {
  const words = container.children.forEach((child) => {
    if (child.name === "a") {
      vocabs.push({
        href: child.attribs.href,
        text: child.children[0].data,
      });
    }
  });
}

console.log(vocabs);
const baseUrl =
  "https://www.realestatedefinition.com/_next/data/JS2eXuMLlAuVMrTKUthzm/";
let i = 0;
let n = vocabs.length;
console.log(n);
const intid = setInterval(() => {
  console.log(i);
  if (i >= n) {
    console.log("done");
    clearInterval(intid);
    callbackable();
  }
  fetchVocabData(vocabs[i]);
  i++;
}, 210);

async function fetchVocabData(vocab) {
  const response = await fetch(`${baseUrl}${vocab.href}.json`);
  const data = await response.json();
  vocab.content = data.pageProps.term.content;
}

function callbackable() {
  console.log("callbackable");
  console.log(vocabs);
  Bun.write("output.json", JSON.stringify(vocabs));
}
