const {ESLint}=require('eslint');
(async()=>{const e=new ESLint({cwd:process.cwd()});const r=await e.lintFiles(['src/Courses/RCM.js']);for(const f of r)for(const m of f.messages)console.log(m.line,m.ruleId,m.message);console.log('lint done')})();
