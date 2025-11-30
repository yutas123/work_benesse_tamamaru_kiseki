import { createRequire } from 'module';
import { gray, yellow, green } from 'kolorist';
import JSZip from 'jszip';
import { readFile, writeFile } from 'fs/promises';
import { readdir, stat } from 'fs/promises';
import { join } from 'path';

const require = createRequire(import.meta.url);
const manifest = require('./package.json');

const date = new Date();
const year = date.getFullYear();
const month = date.getMonth() + 1;
const day = date.getDate();
const hour = date.getHours();
const minute = date.getMinutes();
const second = date.getSeconds();
const hmsBase64 = Buffer.from(`${hour}:${minute}:${second}`).toString("base64").slice(0, 6);
const fullDate = `${year}-${month}-${day}-${hmsBase64}`;

console.log(`${gray(`[zip.js]`)} ${yellow(`Creating zip file for version ${manifest.version} of ${manifest.name}...`)}`);

const exname = process.argv.includes('--exname') ? "_" + process.argv[process.argv.indexOf('--exname') + 1] : '';
const zipName = `${manifest.name.replaceAll(' ', '-')}-${manifest.version}-${fullDate}${exname}`;

async function addToZip(zip, path, basePath = '') {
  const files = await readdir(path);

  for (const file of files) {
    const filePath = join(path, file);
    const stats = await stat(filePath);

    if (stats.isDirectory()) {
      await addToZip(zip, filePath, join(basePath, file));
    } else {
      const content = await readFile(filePath);
      zip.file(join(basePath, file), content, { binary: true, compression: "STORE" });
    }
  }
}

async function createZipFile() {
  const zip = new JSZip();

  await addToZip(zip, 'dist');

  const zipBlob = await zip.generateAsync({ type: "nodebuffer", compression: "STORE" });

  await writeFile(`${zipName}.zip`, zipBlob);

  console.log(`${gray(`[zip.js]`)} ${green(`Zip file ${zipName} created successfully.`)}\n`);
}

createZipFile();