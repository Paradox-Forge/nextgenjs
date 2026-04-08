#!/usr/bin/env node
import inquirer from 'inquirer';
import pc from 'picocolors';
import fs from 'fs-extra';
import { fileURLToPath } from 'url';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
async function init() {
    console.log(pc.bold(pc.blue('\n🚀 Welcome to NextGenJS!')));
    const argProjectName = process.argv[2];
    const answers = await inquirer.prompt([
        {
            type: 'input',
            name: 'projectName',
            message: 'Project name:',
            default: argProjectName || 'my-nextgen-app',
            when: !argProjectName
        },
        {
            type: 'list',
            name: 'language',
            message: 'Select language:',
            choices: [
                { name: pc.blue('TypeScript'), value: 'TypeScript' },
                { name: pc.yellow('JavaScript'), value: 'JavaScript' }
            ]
        }
    ]);
    const projectName = argProjectName || answers.projectName;
    const { language } = answers;
    const targetDir = path.join(process.cwd(), projectName);
    if (fs.existsSync(targetDir)) {
        console.log(pc.red(`\n❌ Error: Directory ${projectName} already exists!`));
        process.exit(1);
    }
    const templateName = language === 'TypeScript' ? 'ts' : 'js';
    // Note: Since the bin is in ./dist/index.js, templates will be in ../templates relative to it.
    const templateDir = path.resolve(__dirname, '../templates', templateName);
    if (!fs.existsSync(templateDir)) {
        // Development mode check: templates might be in ../templates relative to src too if running via ts-node
        const devTemplateDir = path.resolve(__dirname, '../templates', templateName);
        if (!fs.existsSync(devTemplateDir)) {
            console.log(pc.red(`\n❌ Error: Template directory not found at ${templateDir}`));
            process.exit(1);
        }
    }
    console.log(pc.cyan(`\n🏗️  Creating project in ${targetDir}...`));
    // Create project dir
    await fs.ensureDir(targetDir);
    // Copy basic files
    await fs.ensureDir(path.join(targetDir, 'src'));
    if (language === 'TypeScript') {
        await fs.copyFile(path.join(templateDir, 'App.tsx'), path.join(targetDir, 'src/App.tsx'));
        await fs.copyFile(path.join(templateDir, 'main.tsx'), path.join(targetDir, 'src/main.tsx'));
        await fs.copyFile(path.join(templateDir, 'vite.config.ts'), path.join(targetDir, 'vite.config.ts'));
        await fs.copyFile(path.join(templateDir, 'tsconfig.json'), path.join(targetDir, 'tsconfig.json'));
    }
    else {
        await fs.copyFile(path.join(templateDir, 'App.jsx'), path.join(targetDir, 'src/App.jsx'));
        await fs.copyFile(path.join(templateDir, 'main.jsx'), path.join(targetDir, 'src/main.jsx'));
        await fs.copyFile(path.join(templateDir, 'vite.config.js'), path.join(targetDir, 'vite.config.js'));
    }
    await fs.copyFile(path.join(templateDir, 'index.html'), path.join(targetDir, 'index.html'));
    // Create package.json
    const pkgJson = {
        name: projectName,
        private: true,
        version: "0.0.0",
        type: "module",
        scripts: {
            "dev": "vite",
            "build": "vite build",
            "preview": "vite preview"
        },
        dependencies: {
            "nextgenjs": "latest"
        },
        devDependencies: {
            "nextgenjs-compiler": "latest",
            "vite": "^6.3.5"
        }
    };
    if (language === 'TypeScript') {
        pkgJson.devDependencies = {
            ...pkgJson.devDependencies,
            "typescript": "^5.8.3"
        };
    }
    await fs.writeJSON(path.join(targetDir, 'package.json'), pkgJson, { spaces: 2 });
    // Add .gitignore
    const gitignore = `node_modules\ndist\n.vscode\n.DS_Store\n.env\n.env.local`;
    await fs.writeFile(path.join(targetDir, '.gitignore'), gitignore);
    console.log(pc.green(`\n✨ Success! Created ${projectName} at ${targetDir}`));
    console.log('\nTo get started:');
    console.log(pc.cyan(`  cd ${projectName}`));
    console.log(pc.cyan(`  npm install`));
    console.log(pc.cyan(`  npm run dev\n`));
}
init().catch((err) => {
    console.error(pc.red('\n❌ Error during initialization:'), err);
    process.exit(1);
});
