import { readFileSync, writeFileSync } from "fs";

function fixLockFile(filePath) {
  const content = readFileSync(filePath, "utf8");
  const lock = JSON.parse(content);

  let fixCount = 0;
  for (const [key, value] of Object.entries(lock.packages || {})) {
    // If entry has no version and is optional (these are the corrupt core-js placeholders)
    if (!value.version && value.optional === true) {
      value.version = "3.38.1";
      fixCount++;
      console.log(`Fixed: ${key}`);
    }
  }

  if (fixCount > 0) {
    writeFileSync(filePath, JSON.stringify(lock, null, 2));
    console.log(`\nFixed ${fixCount} entries in ${filePath}`);
  } else {
    console.log(`No issues found in ${filePath}`);
  }
}

fixLockFile("./package-lock.json");
fixLockFile("./node_modules/.package-lock.json");
