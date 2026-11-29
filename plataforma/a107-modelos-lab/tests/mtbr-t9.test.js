import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validarInventarioT9,projetarParExperimentalT9,verificarProjecaoT9} from '../src/mtbr-t9.js';
const data=JSON.parse(readFileSync(new URL('../referencias/mt_br_v0_2_candidato_t9.json',import.meta.url),'utf8'));
const ontology=JSON.parse(readFileSync(new URL('../referencias/ontologia_v20_extracao_t6.json',import.meta.url),'utf8'));
const copy=()=>structuredClone(data);
test('T9-01: verifica inventário integral de 25 tipos, 18 relações, 20 restrições',()=>{
 const x=validarInventarioT9(data);assert.equal(x.conforme,true);assert.deepEqual(x.contagens,{tipos:25,relacoes:18,restricoes:20});
});
test('T9-02: preserva a proposta não homologada em todas as 63 linhas',()=>{
 assert.equal(data.situacao,'PROPOSTA_NAO_HOMOLOGADA');
 assert.ok([...data.tipos,...data.relacoes,...data.restricoes].every(x=>x.situacao==='CANDIDATO_NAO_HOMOLOGADO'));
});
test('T9-03: preserva classes e contagens T8',()=>{
 const rows=[...data.tipos,...data.relacoes,...data.restricoes];
 for(const c of ['R','A','D'])assert.equal(rows.filter(x=>x.classe_t8===c).length,21);
});
test('T9-04: registra ajustes somente como proposta, preservando evidência original',()=>{
 const estado=data.tipos.find(x=>x.id==='TBR-001');
 assert.match(estado.fundamentos_originais,/CON-008/);
 assert.equal(estado.conceito_ref_proposto,'CON-005');
 const sistema=data.tipos.find(x=>x.id==='TBR-024');
 assert.match(sistema.fundamentos_originais,/CON-011/);
 assert.equal(sistema.conceito_ref_proposto,'CON-016');
 const rel=data.relacoes.find(x=>x.id==='REL-011');
 assert.equal(rel.predicado_original,'compõe-se de');
 assert.equal(rel.predicado_proposto,'composta por');
});
test('T9-05: inventário parcial não é aceito como pacote completo',()=>{
 const x=copy();x.restricoes.pop();assert.equal(validarInventarioT9(x).codigo,'T9E002');
});
test('T9-06: invenção de ID ou duplicidade bloqueia',()=>{
 const x=copy();x.tipos[0].id='TBR-999';assert.equal(validarInventarioT9(x).codigo,'T9E002');
});
test('T9-07: ambiente REAL é bloqueado',()=>{
 const x=copy();x.ambiente='REAL';assert.equal(validarInventarioT9(x).codigo,'T9E001');
});
test('T9-08: mudança para homologado sem aprovação é bloqueada',()=>{
 const x=copy();x.tipos[0].situacao='HOMOLOGADO';assert.equal(validarInventarioT9(x).codigo,'T9E003');
});
test('T9-09: pendências D1 a D5 são obrigatórias',()=>{
 const x=copy();x.pendencias_conceituais.pop();assert.equal(validarInventarioT9(x).codigo,'T9E004');
});
test('T9-10: relação ontológica alterada é bloqueada',()=>{
 const x=copy();x.relacoes.find(r=>r.id==='REL-001').predicado_original='inventado';
 assert.equal(validarInventarioT9(x).codigo,'T9E007');
});
test('T9-11: referência corrigida Estado não pode voltar a CON-008',()=>{
 const x=copy();x.tipos.find(t=>t.id==='TBR-001').conceito_ref_proposto='CON-008';
 assert.equal(validarInventarioT9(x).codigo,'T9E006');
});
test('T9-12: proposta REL-011 não é transposta silenciosamente',()=>{
 const x=copy();x.relacoes.find(r=>r.id==='REL-011').predicado_proposto='compõe-se de';
 assert.equal(validarInventarioT9(x).codigo,'T9E008');
});
test('T9-13: conceito CON-016 é referência, não decisão sobre natureza do sistema',()=>{
 const x=copy();x.tipos.find(t=>t.id==='TBR-024').conceito_ref_proposto='CON-011';
 assert.equal(validarInventarioT9(x).codigo,'T9E009');
});
test('T9-14: projeção separa IDs de arquivo dos identificadores T7',()=>{
 const x=projetarParExperimentalT9(data);assert.equal(x.conforme,true);
 assert.equal(x.pacote.eot.tipo_raiz,'TBR_001');
 assert.equal(x.pacote.eot.tipos.length,6);assert.equal(x.pacote.eot.relacoes.length,6);
 assert.deepEqual(x.cobertura.excluidos,{tipos:19,relacoes:12,restricoes:20});
});
test('T9-15: integração real entre verificadores candidatos T7 e inventário ontológico T6',()=>{
 const x=verificarProjecaoT9(data,ontology);
 assert.equal(x.conforme,true,JSON.stringify(x.diagnosticos));assert.equal(x.estado,'VERIFICADO_SOMENTE_EM_LABORATORIO');
 assert.equal(x.cobertura.tipos.length,6);assert.equal(x.cobertura.relacoes.length,6);
});
test('T9-16: ausência de referência ontológica falha fechada',()=>{
 const x=verificarProjecaoT9(data,null);assert.equal(x.conforme,false);
});
test('T9-17: predicado da ontologia adulterado não recebe conformidade',()=>{
 const s=structuredClone(ontology);s.relacoes=s.relacoes.filter(x=>!(x.origem==='ESTADO'&&x.predicado==='organiza-se em'&&x.destino==='ENTE FEDERATIVO'));
 assert.equal(verificarProjecaoT9(data,s).conforme,false);
});
test('T9-18: projeção não transporta 20 restrições não homologadas',()=>{
 const x=projetarParExperimentalT9(data);assert.deepEqual(x.pacote.eot.restricoes,[]);
});
test('T9-19: não instancia Brasil ou organização institucional',()=>{
 const x=projetarParExperimentalT9(data),p=x.pacote;
 assert.equal('instancias' in p.eot,false);assert.equal('organizacao_id' in p,false);
 assert.equal('marco_a_autorizado' in p,false);
});
test('T9-20: origem e versão v0.1 preservadas, derivado v0.2 não substitui original',()=>{
 assert.equal(data.origem.versao,'v0.1');assert.equal(data.versao,'v0.2-candidata');
 assert.equal(data.origem.situacao,'PROPOSTA_NAO_HOMOLOGADA');
});
