// collect-errors.js - Script لجمع جميع أخطاء المشروع
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 جاري جمع جميع الأخطاء في المشروع...\n');

const errorReport = {
  timestamp: new Date().toISOString(),
  project: 'LYRA-STOREFRONT',
  totalErrors: 0,
  sections: {}
};

// 🔥 دالة لتشغيل الأوامر وجمع النتائج
function runCommand(command, section) {
  try {
    console.log(`📋 جاري فحص ${section}...`);
    const output = execSync(command, { 
      encoding: 'utf8',
      maxBuffer: 1024 * 1024 * 10, // 10MB buffer
      timeout: 60000 // 60 seconds timeout
    });
    
    if (output.trim()) {
      errorReport.sections[section] = {
        hasErrors: true,
        output: output,
        errorCount: (output.match(/error/gi) || []).length
      };
      errorReport.totalErrors += errorReport.sections[section].errorCount;
      console.log(`❌ وُجد ${errorReport.sections[section].errorCount} خطأ في ${section}`);
    } else {
      errorReport.sections[section] = {
        hasErrors: false,
        output: 'لا توجد أخطاء ✅',
        errorCount: 0
      };
      console.log(`✅ لا توجد أخطاء في ${section}`);
    }
  } catch (error) {
    const errorOutput = error.stdout ? error.stdout.toString() : error.stderr ? error.stderr.toString() : error.message;
    const errorCount = (errorOutput.match(/error/gi) || []).length;
    
    errorReport.sections[section] = {
      hasErrors: true,
      output: errorOutput,
      errorCount: errorCount,
      exitCode: error.status
    };
    errorReport.totalErrors += errorCount;
    console.log(`❌ وُجد ${errorCount} خطأ في ${section}`);
  }
}

// 🔥 فحص TypeScript
runCommand('npx tsc --noEmit', 'TypeScript');

// 🔥 فحص ESLint
runCommand('npx eslint . --ext .ts,.tsx,.js,.jsx', 'ESLint');

// 🔥 فحص Next.js Build
runCommand('npm run build', 'Next.js Build');

// 🔥 فحص Package.json Dependencies
try {
  runCommand('npm ls', 'Dependencies');
} catch (e) {
  // npm ls always fails with dependency issues
}

// 🔥 فحص outdated packages
try {
  runCommand('npm outdated', 'Outdated Packages');
} catch (e) {
  // npm outdated returns exit code 1 when outdated packages exist
}

// 🔥 إنشاء التقرير النهائي
const reportContent = `
# 🚨 تقرير الأخطاء - LYRA STOREFRONT
**التاريخ:** ${errorReport.timestamp}
**إجمالي الأخطاء:** ${errorReport.totalErrors}

---

## 📊 ملخص الأخطاء:
${Object.entries(errorReport.sections).map(([section, data]) => 
  `- **${section}**: ${data.errorCount} خطأ ${data.hasErrors ? '❌' : '✅'}`
).join('\n')}

---

${Object.entries(errorReport.sections).map(([section, data]) => `
## 🔍 ${section}
**عدد الأخطاء:** ${data.errorCount}
**الحالة:** ${data.hasErrors ? 'يحتاج إصلاح ❌' : 'سليم ✅'}

\`\`\`
${data.output}
\`\`\`

---
`).join('\n')}

## 💡 الخطوات المقترحة:
1. إصلاح أخطاء TypeScript أولاً
2. إصلاح أخطاء ESLint  
3. حل مشاكل Dependencies
4. اختبار Build النهائي

**تم إنشاء هذا التقرير تلقائياً بواسطة collect-errors.js**
`;

// 🔥 حفظ التقرير
const reportPath = path.join(__dirname, 'error-report.md');
fs.writeFileSync(reportPath, reportContent, 'utf8');

// 🔥 إنشاء نسخة JSON للمعالجة البرمجية
const jsonReportPath = path.join(__dirname, 'error-report.json');
fs.writeFileSync(jsonReportPath, JSON.stringify(errorReport, null, 2), 'utf8');

console.log('\n🎉 تم إنشاء تقرير الأخطاء بنجاح!');
console.log(`📄 الملف النصي: ${reportPath}`);
console.log(`📊 الملف JSON: ${jsonReportPath}`);
console.log(`\n📋 إجمالي الأخطاء: ${errorReport.totalErrors}`);

if (errorReport.totalErrors > 0) {
  console.log('\n🔧 اتبع الخطوات في التقرير لحل الأخطاء');
  process.exit(1);
} else {
  console.log('\n✅ مبروك! لا توجد أخطاء في المشروع');
  process.exit(0);
}