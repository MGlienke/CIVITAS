import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {METAMODELO_T7,verificarModeloT7} from '../src/metamodelo-t7.js';
import {validarParContraReferenciaV20} from '../src/referencia-v20.js';
const snapshot=JSON.parse(readFileSync(fileURLToPath(new URL('../referencias/ontologia_v20_extracao_t6.json',import.meta.url)),'utf8'));
function example(){
 return {formato:'CIVITAS-MO-T7-LAB-1',ambiente:'SIMULADO',
  metamodelo:{id:METAMODELO_T7.id,versao:METAMODELO_T7.versao},
  eot:{id:'EOT_LAB',versao:'v1',ontologia_versao:'v20',tipo_raiz:'tEstado',
   tipos:[{id:'tEstado',conceito_ref:'CON-005',exige_fundamentacao:true},
    {id:'tEnte',conceito_ref:'CON-010',exige_fundamentacao:true}],
   relacoes:[{id:'rOrganiza',origem:'tEstado',destino:'tEnte',predicado:'organiza-se em',exige_fundamentacao:true}],
   restricoes:[{id:'restrFund',alvo:'rOrganiza',tipo:'EXIGIR_FUNDAMENTO',referencia:'REG_UC001_05'}]},
  ent:{id:'ENT_LAB',versao:'v1',eot_id:'EOT_LAB',eot_versao:'v1',ontologia_versao:'v20',
   exigencias:[{id:'e1',alvo:'tipo:tEstado',tipo_documento:'FundamentoConstitutivo'},
    {id:'e2',alvo:'tipo:tEnte',tipo_documento:'FundamentoDeOrganizacao'},
    {id:'e3',alvo:'relacao:rOrganiza',tipo_documento:'FundamentoDeRelacao'}]}
 };
}
const port =({tipos,relacoes,versao})=>{
 const p=example();
 p.eot.tipos=tipos;p.eot.relacoes=relacoes;
 p.eot.ontologia_versao=versao;p.ent.ontologia_versao=versao;
 p.eot.restricoes=[];
 // read-only port to T6, reference real v20.
 const r=validarParContraReferenciaV20({
  formato:'CIVITAS-T6-LAB-1',ambiente:'SIMULADO',eot:{
   ...p.eot,referencia_ontologia:versao
  },ent:{...p.ent,referencia_ontologia:versao}
 },snapshot);
 return {conforme:r.conforme};
};
const run=(p=example(), options={referenciaConceitual:port})=>verificarModeloT7(p,options);
const has=(r,c)=>r.diagnosticos.some(d=>d.codigo===c);
test('T7-01: não afirma que o candidato é homologado',()=>{
 assert.equal(METAMODELO_T7.status,'CANDIDATO_NAO_HOMOLOGADO');
});
test('T7-02: par tipológico de laboratório verifica metamodelo e correspondência v20',()=>{
 const r=run();assert.equal(r.conforme,true,JSON.stringify(r.diagnosticos));
 assert.equal(r.alcance,'CONFORMIDADE_ESTRUTURAL_EM_LABORATORIO');
});
test('T7-03: envelope não pode conter ambiente institucional real',()=>{
 const p=example();p.ambiente='REAL';assert.ok(has(run(p),'MO-T7-001'));
});
test('T7-04: identidade/versão do metamodelo é obrigatória',()=>{
 const p=example();p.metamodelo.versao='v2';assert.ok(has(run(p),'MO-T7-001'));
});
test('T7-05: EOT e ENT são importadas conjuntamente',()=>{
 const p=example();delete p.ent;assert.ok(has(run(p),'MO-T7-001'));
});
test('T7-06: ENT associada à outra versão é recusada',()=>{
 const p=example();p.ent.eot_versao='v2';assert.ok(has(run(p),'MO-T7-002'));
});
test('T7-07: proíbe tipos duplicados',()=>{
 const p=example();p.eot.tipos.push({...p.eot.tipos[0]});assert.ok(has(run(p),'MO-T7-006'));
});
test('T7-08: exige tipo raiz existente',()=>{
 const p=example();p.eot.tipo_raiz='x';assert.ok(has(run(p),'MO-T7-007'));
});
test('T7-09: exige origem e destino conhecidos na relação',()=>{
 const p=example();p.eot.relacoes[0].origem='x';assert.ok(has(run(p),'MO-T7-010'));
});
test('T7-10: proíbe relações duplicadas',()=>{
 const p=example();p.eot.relacoes.push({...p.eot.relacoes[0]});assert.ok(has(run(p),'MO-T7-009'));
});
test('T7-11: restrição declarada contra relação presente acusa incompatibilidade',()=>{
 const p=example();p.eot.restricoes=[{id:'p1',tipo:'PROIBIR_RELACAO',alvo:'rOrganiza',referencia:'TEST_RULE'}];
 assert.ok(has(run(p),'MO-T7-015'));
});
test('T7-12: restrição desconhecida não é executada nem aceita',()=>{
 const p=example();p.eot.restricoes[0].tipo='EVAL';assert.ok(has(run(p),'MO-T7-013'));
});
test('T7-13: exigência normativa abstrata não pode faltar',()=>{
 const p=example();p.ent.exigencias.splice(1,1);assert.ok(has(run(p),'MO-T7-022'));
});
test('T7-14: alvo da exigência precisa existir',()=>{
 const p=example();p.ent.exigencias[0].alvo='tipo:NAO_EXISTE';assert.ok(has(run(p),'MO-T7-019'));
});
test('T7-15: múltiplos tipos de documento podem satisfazer mesmo alvo abstrato',()=>{
 const p=example();p.ent.exigencias.push({id:'e4',alvo:'tipo:tEstado',tipo_documento:'OutroDocumento'});
 assert.equal(run(p).conforme,true);
});
test('T7-16: identidade de exigência deve ser única',()=>{
 const p=example();p.ent.exigencias.push({...p.ent.exigencias[0]});assert.ok(has(run(p),'MO-T7-018'));
});
test('T7-17: sem ontologia verificável a conformidade não é declarada',()=>{
 assert.ok(has(run(example(),{}),'MO-T7-025'));
});
test('T7-18: conceito inventado é recusado pela porta v20',()=>{
 const p=example();p.eot.tipos[1].conceito_ref='CON-999';
 assert.ok(has(run(p),'MO-T7-024'));
});
test('T7-19: predicado inventado é recusado pela porta v20',()=>{
 const p=example();p.eot.relacoes[0].predicado='criou diretamente';
 assert.ok(has(run(p),'MO-T7-024'));
});
test('T7-20: hashes canônicos são independentes da ordem das propriedades',()=>{
 const p=example(),q=structuredClone(p);
 q.ent={exigencias:q.ent.exigencias,ontologia_versao:q.ent.ontologia_versao,eot_versao:q.ent.eot_versao,eot_id:q.ent.eot_id,versao:q.ent.versao,id:q.ent.id};
 assert.equal(run(p).hash,run(q).hash);
});
test('T7-21: não cria instâncias, provas jurídicas, clientes ou Marco A',()=>{
 const r=run();assert.equal(r.conforme,true);
 assert.equal('instancia' in r,false);assert.equal('marco_a_autorizado' in r,false);
});
test('T7-22: versão de ontologia EOT/ENT divergente é recusada',()=>{
 const p=example();p.ent.ontologia_versao='v21';assert.ok(has(run(p),'MO-T7-002'));
});
test('T7-23: verificações externas indisponíveis falham fechadas',()=>{
 const r=run(example(),{referenciaConceitual:()=>{throw Error('offline')}});
 assert.ok(has(r,'MO-T7-024'));
});
