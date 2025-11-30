import fs from 'fs-extra';
import path from 'path';
import dotenv from 'dotenv';
import { red, green, yellow } from 'kolorist';

let mode = '';
const modeIndex = process.argv.findIndex(arg => arg === '--mode');
if (modeIndex !== -1 && modeIndex + 1 < process.argv.length) {
  mode = process.argv[modeIndex + 1];
}

const loadEnvFiles = () => {
  const localEnvPath = path.resolve(__dirname, '.env.local');
  const localEnv = fs.existsSync(localEnvPath) 
    ? dotenv.parse(fs.readFileSync(localEnvPath)) 
    : {};

  console.log(yellow(`Loaded environment from ${localEnvPath}`));
  
  if (mode) {
    const modeEnvPath = path.resolve(__dirname, `.env.${mode}`);
    
    if (fs.existsSync(modeEnvPath)) {
      const modeEnv = dotenv.parse(fs.readFileSync(modeEnvPath));
      console.log(yellow(`Loaded environment from ${modeEnvPath}`));
      
      const mergedEnv = { ...localEnv, ...modeEnv };
      
      Object.entries(mergedEnv).forEach(([key, value]) => {
        process.env[key] = value;
      });
      
      console.log(green(`Successfully merged environment variables with mode: ${mode}`));
      return;
    } else {
      console.log(yellow(`Mode env file ${modeEnvPath} not found, using only .env.local`));
    }
  }
  
  Object.entries(localEnv).forEach(([key, value]) => {
    process.env[key] = value;
  });
}

loadEnvFiles();

const override = async () => {
  try {
    const distPath = path.resolve(__dirname, process.env.VITE_APP_DIST || './dist');
    const distOverridePath = path.resolve(__dirname, process.env.VITE_APP_DIST_OVERRIDE || '/Users/chink/overrides/czemi-t.benesse.ne.jp/member/chu_all/kisekiforest/2025');
    const distCdnPath = path.resolve(__dirname, process.env.VITE_APP_DIST_CDN || './dist-cdn');
    const distCdnOverridePath = path.resolve(__dirname, process.env.VITE_APP_DIST_CDN_OVERRIDE || '/Users/chink/overrides/chuak.benesse.ne.jp/kisekiforest-test');

    console.log(yellow(`Using paths:`));
    console.log(`  DIST: ${distPath}`);
    console.log(`  OVERRIDE: ${distOverridePath}`);
    console.log(`  CDN: ${distCdnPath}`);
    console.log(`  CDN_OVERRIDE: ${distCdnOverridePath}`);

    await fs.copy(distPath, distOverridePath, { overwrite: true });
    console.log(green(`Successfully moved and overwritten files from ${distPath} to ${distOverridePath}`));

    await fs.copy(distCdnPath, distCdnOverridePath, { overwrite: true });
    console.log(green(`Successfully moved and overwritten files from ${distCdnPath} to ${distCdnOverridePath}`));
  } catch (err) {
    console.error(red('Error during file move and overwrite:'), err);
  }
};

override();