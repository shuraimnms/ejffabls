const fs = require("fs");
const path = require("path");

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, "utf8");
  let original = content;

  if (
    filePath.includes("/_authenticated/admin/") ||
    filePath.includes("/_authenticated/super-admin/") ||
    filePath.includes("/components/super-admin/") ||
    filePath.includes("/components/ui/")
  ) {
    content = content.replace(/ijarcm/gi, (match) => {
      if (match === "IJARCM") return "EJFFABLS";
      if (match === "ijarcm") return "ejffabls";
      if (match === "Ijarcm") return "Ejffabls";
      return "ejffabls";
    });

    content = content.replace(/Commerce/g, "Food Science");
    content = content.replace(/commerce/g, "food science");
    content = content.replace(/Management/g, "Bio-Life Sciences");
    content = content.replace(/management/g, "bio-life sciences");
  }

  if (filePath.includes("/routes/")) {
    content = content.replace(/{ title: [^}]+IJARCM[^}]+ }/gi, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    content = content.replace(/{ name: "description"[^}]+IJARCM[^}]+ }/gi, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    content = content.replace(/{ property: "og:title"[^}]+IJARCM[^}]+ }/gi, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    content = content.replace(/{ property: "og:description"[^}]+IJARCM[^}]+ }/gi, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    content = content.replace(/title: "[^"]*IJARCM[^"]*"/gi, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    // Adding extra regex to catch the meta links if there are array mappings
    content = content.replace(/meta:\s*\[{([^\]]+)IJARCM([^\]]+)}\]/g, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
    content = content.replace(/meta:\s*\[([^\]]+)IJARCM([^\]]+)\]/g, (match) =>
      match.replace(/IJARCM/g, "EJFFABLS"),
    );
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content);
  }
}

function walk(dir) {
  const list = fs.readdirSync(dir);
  for (let file of list) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      walk(file);
    } else {
      if (file.endsWith(".tsx") || file.endsWith(".ts")) {
        const normalized = file.replace(/\\/g, "/");
        replaceInFile(normalized);
      }
    }
  }
}

walk("c:/projects/websites/ejffabls/src");

// Also update journal.ts
let c = fs.readFileSync("c:/projects/websites/ejffabls/src/lib/journal.ts", "utf8");
c = c.replace(
  /name: "International Journal of Academic Research in Commerce & Management"/,
  'name: "European Journal of Food, Fashion, and Bio-Life Sciences"',
);
c = c.replace(/short: "IJARCM"/, 'short: "EJFFABLS"');
c = c.replace(
  /tagline:\s*"[^"]+"/,
  'tagline: "A Peer-Reviewed, Open Access International Journal for High-Quality Research in Food Science, Fashion Technology, Biotechnology, Nutrition, Life Sciences and Allied Disciplines."',
);
c = c.replace(/editor@ijarcm\.com/, "editor@ejffabls.com");
c = c.replace(/IJARCM/g, "EJFFABLS");
c = c.replace(/Commerce/g, "Food Science");
c = c.replace(/Management/g, "Bio-Life Sciences");
c = c.replace(/Accounting & Finance/g, "Fashion Technology");
c = c.replace(/Accounting, finance, banking, fintech\./g, "Fashion design, textiles, apparel.");
c = c.replace(/Marketing/g, "Biotechnology");
c = c.replace(/Marketing and consumer behaviour\./g, "Biotech and genetics.");
c = c.replace(/Human Resource Bio-Life Sciences/g, "Nutrition");
c = c.replace(/HRM and organisational behaviour\./g, "Clinical nutrition and dietetics.");
c = c.replace(/Economics/g, "Life Sciences");
c = c.replace(/Economics and policy studies\./g, "General life sciences.");
c = c.replace(/Entrepreneurship/g, "Food Technology");
c = c.replace(/Entrepreneurship and innovation\./g, "Food processing and safety.");
c = c.replace(/Digital Business/g, "Bio-Informatics");
c = c.replace(/Digital business and emerging tech\./g, "Computational biology and informatics.");
fs.writeFileSync("c:/projects/websites/ejffabls/src/lib/journal.ts", c);

console.log("Update complete.");
