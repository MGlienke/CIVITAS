import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const doc=readFileSync(new URL('../docs/revisoes/REV-T8-MT-BR-001_Revisao_Tipos_Relacoes_Restricoes_v0_1.md',import.meta.url),'utf8');
const records=[...doc.matchAll(/^\| (TBR|REL|RST)-(\d{3}) \| ([^\n]+)$/gm)];
const counts={TBR:25,REL:18,RST:20};
test('T8-01: todas as 63 linhas da matriz estão classificadas',()=>{
 assert.equal(records.length,63);
 for(const [prefix,n] of Object.entries(counts)){
  const rows=records.filter(x=>x[1]===prefix);
  assert.equal(rows.length,n);
  for(let i=1;i<=n;i++)assert.ok(rows.some(x=>Number(x[2])===i),prefix+'-'+String(i).padStart(3,'0'));
 }
});
test('T8-02: cada linha possui uma classe R, A ou D e não duplica IDs',()=>{
 const ids=new Set();
 for(const m of records){
  const fields=m[0].split('|').map(x=>x.trim());
  assert.match(fields[3],/^\*\*[RAD]\*\*$/);
  assert.ok(fields[4].length>25);
  assert.ok(fields[5].length>25);
  const id=m[1]+'-'+m[2];assert.ok(!ids.has(id));ids.add(id);
 }
});
test('T8-03: relatório preserva não homologação',()=>{
 assert.match(doc,/PROPOSTA NÃO HOMOLOGADA/);
 assert.match(doc,/NÃO HOMOLOGADA/);
 assert.match(doc,/não homologou nem importou MT-BR v0\.1/i);
});
test('T8-04: questões D1 a D5 identificadas',()=>{
 for(let n=1;n<=5;n++)assert.match(doc,new RegExp('\\| D'+n+' \\|'));
});
