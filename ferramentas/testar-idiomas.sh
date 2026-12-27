# Liga os idiomas de src/i18n/textos só durante os testes e desfaz no fim. Uso: bash ferramentas/testar-idiomas.sh [arquivos de teste]
cp src/i18n/idiomas.ts capturas/robo/temp/idiomas.sem60.ts
node -e "
const fs=require('fs');const l=fs.readdirSync('src/i18n/textos').map(f=>f.slice(0,-4)).filter(x=>x!='en');
const n=l.map(x=>{let t=new Intl.DisplayNames([x],{type:'language'}).of(x);t=t[0].toLocaleUpperCase(x)+t.slice(1);return x+': '+JSON.stringify(t)});
let s=fs.readFileSync('src/i18n/idiomas.ts','utf8');s=s.replace(\"fil: 'Filipino',\",\"fil: 'Filipino',\n  \"+n.join(', ')+',');fs.writeFileSync('src/i18n/idiomas.ts',s)"
npx vitest run --maxWorkers=4 --testTimeout=60000 "$@" > capturas/robo/test60.log 2>&1
cp capturas/robo/temp/idiomas.sem60.ts src/i18n/idiomas.ts
grep -E "FAIL|Error: |Tests " capturas/robo/test60.log | sort -u | cut -c1-260
