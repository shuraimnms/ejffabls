const fs = require("fs");
const path = require("path");

const dir = "c:/projects/websites/ejffabls/src/routes";
const files = [
  "archives.tsx",
  "archives.issue.tsx",
  "archives.volume.tsx",
  "archives.year.tsx",
  "indexing.tsx",
  "google-scholar.tsx",
  "crossref.tsx",
  "road.tsx",
  "copernicus.tsx",
  "author-guidelines.tsx",
  "submission-guidelines.tsx",
  "copyright-form.tsx",
  "author-declaration-form.tsx",
  "peer-review-policy.tsx",
  "open-access-policy.tsx",
  "plagiarism-policy.tsx",
];

files.forEach((file) => {
  const filePath = path.join(dir, file);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, "utf8");
    const matches = content.match(/IJARCM|ijarcm|Commerce|Management/gi);
    if (matches) {
      console.log(`--- ${file} ---`);
      console.log([...new Set(matches)].join(", "));
    }
  } else {
    console.log(`Missing: ${file}`);
  }
});
