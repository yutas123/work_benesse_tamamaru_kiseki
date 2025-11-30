import { readFile, writeFile, readdir, stat } from 'fs/promises';
import path from 'path';
import { green, red, yellow, blue, gray, magenta, cyan, bold } from 'kolorist';

async function findFiles(dir: string, pattern: RegExp): Promise<string[]> {
  const result: string[] = [];
  
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      
      if (entry.isDirectory()) {
        const subDirFiles = await findFiles(fullPath, pattern);
        result.push(...subDirFiles);
      } else if (pattern.test(entry.name)) {
        result.push(fullPath);
      }
    }
  } catch (err) {
    console.log(`${yellow('⚠️')} Unable to read directory ${dir}: ${err.message}`);
  }
  
  return result;
}

async function updateLive2dModels() {
  try {
    console.log(`${blue('📦')} ${bold(blue('Live2D Model Updater'))}`);
    console.log(`${gray('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')}\n`);
    
    const basePath = 'public/assets/live2d';
    try {
      await stat(basePath);
    } catch (err) {
      console.log(`${red('❌')} Base directory ${yellow(basePath)} does not exist`);
      return;
    }
    
    console.log(`${cyan('🔍')} Searching for model3.json files...`);
    const files = await findFiles(basePath, /\.model3\.json$/);
    
    if (files.length === 0) {
      console.log(`${yellow('⚠️')} ${bold('No model3.json files found.')}`);
      console.log(`${gray('Make sure the path public/assets/live2d/ exists and contains Live2D models.')}`);
      return;
    }
    
    console.log(`${cyan('🔍')} ${bold(`Found ${yellow(files.length)} model3.json files`)}`);
    
    for (const file of files) {
      try {
        const content = await readFile(file, 'utf8');
        const jsonData = JSON.parse(content);
        
        let clickFile = "click.motion3.json";
        let defFile = "def.motion3.json";
        
        if (jsonData.FileReferences?.Motions) {
          const motions = jsonData.FileReferences.Motions;
          const defaultMotions = motions[""] || [];
          
          const clickMotion = defaultMotions.find(m => 
            m.File && m.File.toLowerCase().includes("click"));
          if (clickMotion) clickFile = clickMotion.File;
          
         const defMotion = defaultMotions.find(m => 
            m.File && m.File.toLowerCase().includes("def"));
          if (defMotion) defFile = defMotion.File;
        }
        
       if (jsonData.FileReferences) {
          jsonData.FileReferences.Motions = {
            "Def": [
              {
                "File": defFile,
                "FadeInTime": 0.001,
                "FadeOutTime": 0.001
              }
            ],
            "Click": [
              {
                "File": clickFile,
                "FadeInTime": 0.001,
                "FadeOutTime": 0.001
              }
            ]
          };
        }
        
        await writeFile(file, JSON.stringify(jsonData, null, '\t'), 'utf8');
        console.log(`${green('✓')} Updated: ${magenta(path.basename(file))}`);
      } catch (err) {
        console.error(`${red('✗')} Error processing ${yellow(path.basename(file))}: ${red(err.message)}`);
      }
    }
    
    console.log(`\n${gray('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')}`);
    console.log(`${green('✅')} ${bold(green('All Live2D model files have been updated successfully'))}`);
  } catch (err) {
    console.error(`\n${red('❌')} ${bold(red('Error:'))} ${red(err?.message || 'Unknown error occurred')}`);
    process.exit(1);
  }
}

updateLive2dModels();