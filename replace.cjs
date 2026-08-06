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
    let content = fs.readFileSync(filePath, "utf8");

    // Replace IJARCM -> EJFFABLS
    content = content.replace(/IJARCM/g, "EJFFABLS");
    // Replace ijarcm -> ejffabls
    content = content.replace(/ijarcm/g, "ejffabls");
    // Replace Commerce and Management -> Bio-Life, Food and Fashion
    content = content.replace(/Commerce and Management/g, "Bio-Life, Food and Fashion");
    content = content.replace(/Commerce & Management/g, "Bio-Life, Food & Fashion");
    content = content.replace(/Commerce/g, "Bio-Life");
    content = content.replace(/Management/g, "Food and Fashion");
    // Adjust potential weird replacements from the generic Commerce/Management

    fs.writeFileSync(filePath, content, "utf8");
  }
});
console.log("Replaced successfully");
