import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { EventEmitter } from "events";
import os from "node:os";
import { log } from "node:console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//! 1) Log current file path and directory

const logCurrentPaths = () => {
  console.log({ File: __filename, Dir: __dirname });
};

logCurrentPaths();

//! 2) Get file name from a path

const getFileName = (filePath) => path.basename(filePath);
console.log(getFileName(` /user/files/report.pdf `));
console.log(getFileName(` /home/ziad/project/index.js`));

//! 3) Build a path from an object

let obj = {
  dir: "js",
  name: "app2",
  ext: ".js",
};
const buildPath = (obj) => path.format(obj);
console.log(buildPath(obj));

//! 4) Get file extension

let getFileExtension = (filePath) => path.extname(filePath);
console.log(getFileExtension(`/docs/readme.md`));

//! 5) Parse a path and return name and ext

const XPath = (filePathe) => {
  let { name, ext } = path.parse(filePathe);

  return {
    Name: name,
    Ext: ext,
  };
};

console.log(XPath(`D:/route_back-end/java-script/js/assignment_2.js`));

//! 6) Is the path absolute?

let chechAbsolute = (tx) => path.isAbsolute(tx);
console.log(
  chechAbsolute("D:\\route_back-end\\java-script\\js\\assignment_2.js"),
);
console.log(
  chechAbsolute("f\\ImportantFile\\Route\\W3 // workshop3\\data.txt"),
);

//! 7) Join multiple segments

let getJoin = (...segments) => path.join(...segments);
console.log(getJoin("src", "components", "App.js"));

//! 8) Resolve a relative path to an absolute one

let resolvePath = (filePath) => path.resolve(filePath);

console.log(resolvePath("index.js"));

//! 9) Join two paths

const joinTwoPaths = (first, second) => path.join(first, second);

console.log(joinTwoPaths("/folder1", "folder2/file.txt "));

//! 10) Delete a file asynchronously

const deleteFileAsync = (filePath) => {
  fs.unlink(filePath, (err) => {
    if (err) return console.error(`Failed to delete: ${err.message}`);
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
};
deleteFileAsync("./test.js");

// 11) Create a folder synchronously

const creatFilesync = (filePath) => {
  try {
    fs.mkdirSync(filePath, { recursive: true });
    console.log("Success");
  } catch (err) {
    console.error(`Failed to create folder: ${err.message}`);
  }
};

creatFilesync("../test/err");

//! 12) "start" event -> welcome message

const creatStartSteam = new EventEmitter();

creatStartSteam.on("Start", () => {
  console.log("Welcome event triggered!");
});
creatStartSteam.emit("Start");

//! 13) "login" event with a username parameter

const loginEventStream = new EventEmitter();
loginEventStream.on("login", (Name) => {
  console.log(`User logged in:${Name} `);
});
loginEventStream.emit("login", "Ziad");

// 14) Read a file synchronously and log its contents

const readFileContent = (filePath) => {
  try {
    const content = fs.readFileSync(filePath, "utf-8");
    console.log("the file content :", content);
    return content;
  } catch (err) {
    console.error(`Failed to read file: ${err.message}`);
  }
};

readFileContent("./users.txt");


//! 15) Write asynchronously to a file

const writeFileAsync = (filePath, content) => {
  fs.writeFile(filePath, content, (err) => {
     if (err) return console.error(`Failed to write: ${err.message}`);
     console.log(`Saved to ${filePath} file`);
  });
}

writeFileAsync("./x.js", "Hello Ziad Ammar;");
writeFileAsync("./x.js", "Hello Ziad ");

// 16) Check if a path exists

const checkingExistence = (FilePath) => {
   console.log(fs.existsSync(FilePath));

}
checkingExistence("./x.js")

//! 17) OS platform and CPU architecture

const getSystemInfo = () => ({ Platform: os.platform(), Arch: os.arch() });
console.log(getSystemInfo());


//! 18) Read a file in chunks and log each chunk
import { createReadStream } from "fs";
const readInChunks = (filePath) => {
  const readStream = createReadStream(filePath, {
    encoding: "utf-8",
    highWaterMark: 82 * 1024,
  });

  readStream.on("data", (chunk) => {
    console.log({chunk});
  });

  readStream.on("end", () => {
    console.log("Finished reading file");
  });

  readStream.on("error", (err) => {
    console.log("Error:", err.message);
  });
};

readInChunks("./readFile.txt");

//! 19) Copy a file using readable + writable streams

const copyWithStreams = (source, destination) => {
  const ReadStream = fs.createReadStream(source);
  const WriteStream = fs.createWriteStream(destination);

  ReadStream.pipe(WriteStream);

  WriteStream.on("finish", () => console.log("File Success copied"));
  ReadStream.on("error", (err) => console.error(err.message));
  WriteStream.on("error", (err) => console.error(err.message));
};

copyWithStreams("./readFile.txt", "./readFile_copy.txt");

//! 20) Pipeline: read -> gzip -> write

import zlib from "node:zlib"; 
import { pipeline } from "node:stream";
const compressFile = (source, destination) => {
  pipeline(
    fs.createReadStream(source),
    zlib.createGzip(),
    fs.createWriteStream(destination),
    (err) => {
      if (err) return console.error("Pipeline failed:", err.message);
      console.log(`Compressed ${source} -> ${destination}`);
    },
  );
};

compressFile("./readFile.txt", "./readFile.txt.gz")