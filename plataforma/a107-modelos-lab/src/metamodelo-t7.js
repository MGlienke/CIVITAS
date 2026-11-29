/**
 * T7 - núcleo computacional CANDIDATO do Metamodelo Organizacional nativo.
 * Este núcleo modela TIPOS, RELAÇÕES TIPOLÓGICAS, RESTRIÇÕES e EXIGÊNCIAS
 * NORMATIVAS ABSTRATAS. Não define tipos brasileiros; não valida juridicamente
 * fundamentos; não instancia organizações; não implementa identidade real.
 *
 * Política de segurança: validador estrutural, sem avaliação de código fornecido
 * no pacote nem inferência de fatos ou relações não declarados.
 */
import {createHash} from 'node:crypto';

const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const id=v=>typeof v==='string'&&/^[A-Za-z][A-Za-z0-9_.:-]{0,127}$/.test(v);
const predicado=v=>typeof v==='string'&&v.trim().length>0&&v.length<=180;
const arr=Array.isArray;
const canon=v=>JSON.stringify(v,(_k,x)=>obj(x)?Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b))):x);
const digest=v=>createHash('sha256').update(canon(v)).digest('hex');
const diag=(codigo,caminho,mensagem)=>({codigo,caminho,mensagem});
export const METAMODELO_T7=Object.freeze({
 id:'CIVITAS-MO-NATIVO-T7-CANDIDATO',
 versao:'0.1.0-lab',
 status:'CANDIDATO_NAO_HOMOLOGADO',
 escopo:'Estrutura formal de tipos, relacoes, restricoes declarativas e exigencias normativas abstratas; sem tipologia nacional'
});

/**
 * Contrato de intercâmbio CANDIDATO (somente laboratório):
 * {
 *  formato:"CIVITAS-MO-T7-LAB-1", ambiente:"SIMULADO",
 *  metamodelo:{id:METAMODELO_T7.id,versao:METAMODELO_T7.versao},
 *  eot:{id,versao,ontologia_versao,tipo_raiz,tipos:[{id,conceito_ref,exige_fundamentacao}],
 *       relacoes:[{id,origem,destino,predicado,exige_fundamentacao}],
 *       restricoes:[{id,alvo,tipo,referencia}]},
 *  ent:{id,versao,eot_id,eot_versao,ontologia_versao,
 *       exigencias:[{id,alvo,tipo_documento}]}
 * }
 *
 * Restrições implementadas: "PROIBIR_RELACAO" por ID tipológico,
 * "EXIGIR_FUNDAMENTO" por alvo; outras condições requerem nova decisão
 * antes de codificação. A proibição não modifica a rede ontológica.
 */
export function verificarModeloT7(pacote,{referenciaConceitual}={}) {
 const d=[],add=(c,p,m)=>d.push(diag(c,p,m));
 if(!obj(pacote)||pacote.formato!=='CIVITAS-MO-T7-LAB-1'||pacote.ambiente!=='SIMULADO'||
    !obj(pacote.metamodelo)||pacote.metamodelo.id!==METAMODELO_T7.id||
    pacote.metamodelo.versao!==METAMODELO_T7.versao||!obj(pacote.eot)||!obj(pacote.ent)) {
  add('MO-T7-001','$','Envelope, ambiente ou metamodelo incompatível');
  return {conforme:false,diagnosticos:d,hash:null,metamodelo:METAMODELO_T7};
 }
 const {eot,ent}=pacote;
 if(![eot.id,eot.versao,eot.tipo_raiz,ent.id,ent.versao,ent.eot_id,ent.eot_versao,
   eot.ontologia_versao,ent.ontologia_versao].every(id) ||
   eot.id!==ent.eot_id||eot.versao!==ent.eot_versao||
   eot.ontologia_versao!==ent.ontologia_versao) {
  add('MO-T7-002','$.eot/ent','EOT e ENT não estão associadas às mesmas versões');
 }
 if(!arr(eot.tipos)||!arr(eot.relacoes)||!arr(eot.restricoes)||!arr(ent.exigencias)){
  add('MO-T7-003','$.eot/ent','Coleções de tipos, relações, restrições e exigências são obrigatórias');
  return {conforme:false,diagnosticos:d,hash:null,metamodelo:METAMODELO_T7};
 }
 if(!eot.tipos.length)add('MO-T7-004','$.eot.tipos','EOT sem tipos');
 const types=new Map(),rels=new Map(),req=new Map(),reqIds=new Set(),constraints=new Set();
 eot.tipos.forEach((t,i)=>{
  const at='$.eot.tipos['+i+']';
  if(!obj(t)||!id(t.id)||!id(t.conceito_ref)||typeof t.exige_fundamentacao!=='boolean'){
   add('MO-T7-005',at,'Tipo incompleto');return;
  }
  if(types.has(t.id))add('MO-T7-006',at,'Tipo duplicado');
  else types.set(t.id,t);
 });
 if(!types.has(eot.tipo_raiz))add('MO-T7-007','$.eot.tipo_raiz','Tipo raiz não definido');
 eot.relacoes.forEach((r,i)=>{
  const at='$.eot.relacoes['+i+']';
  if(!obj(r)||![r.id,r.origem,r.destino].every(id)||!predicado(r.predicado)||
     typeof r.exige_fundamentacao!=='boolean'){
   add('MO-T7-008',at,'Relação incompleta');return;
  }
  if(rels.has(r.id))add('MO-T7-009',at,'Relação duplicada');
  else rels.set(r.id,r);
  if(!types.has(r.origem)||!types.has(r.destino))
   add('MO-T7-010',at,'Relação tem origem/destino não registrados');
 });
 const oblig=new Set();
 for(const t of types.values()) if(t.exige_fundamentacao)oblig.add('tipo:'+t.id);
 for(const r of rels.values()) if(r.exige_fundamentacao)oblig.add('relacao:'+r.id);
 eot.restricoes.forEach((r,i)=>{
  const at='$.eot.restricoes['+i+']';
  if(!obj(r)||!id(r.id)||!id(r.alvo)||!id(r.tipo)||!id(r.referencia)) {
   add('MO-T7-011',at,'Restrição incompleta');return;
  }
  if(constraints.has(r.id))add('MO-T7-012',at,'Restrição duplicada');
  constraints.add(r.id);
  if(!['PROIBIR_RELACAO','EXIGIR_FUNDAMENTO'].includes(r.tipo)){
   add('MO-T7-013',at,'Tipo de restrição ainda não definido no candidato T7');return;
  }
  if(r.tipo==='PROIBIR_RELACAO'&&!rels.has(r.alvo))
   add('MO-T7-014',at,'Restrição aponta para relação desconhecida');
  if(r.tipo==='PROIBIR_RELACAO'&&rels.has(r.alvo))
   add('MO-T7-015',at,'Relação declarada e simultaneamente proibida no mesmo pacote');
  if(r.tipo==='EXIGIR_FUNDAMENTO'){
   // O campo "alvo" da restrição referencia um ID tipológico ou relacional.
   if(types.has(r.alvo))oblig.add('tipo:'+r.alvo);
   else if(rels.has(r.alvo))oblig.add('relacao:'+r.alvo);
   else add('MO-T7-016',at,'Exigência obrigatória aponta para alvo desconhecido');
  }
 });
 ent.exigencias.forEach((e,i)=>{
  const at='$.ent.exigencias['+i+']';
  if(!obj(e)||![e.id,e.alvo,e.tipo_documento].every(id)){
   add('MO-T7-017',at,'Exigência normativa abstrata incompleta');return;
  }
  if(reqIds.has(e.id))add('MO-T7-018',at,'Identificador de exigência duplicado');
  reqIds.add(e.id);
  req.set(e.alvo,true);
  if(e.alvo.startsWith('tipo:')){
   if(!types.has(e.alvo.slice(5)))add('MO-T7-019',at,'Tipo referido não existe');
  }else if(e.alvo.startsWith('relacao:')){
   if(!rels.has(e.alvo.slice(8)))add('MO-T7-020',at,'Relação referida não existe');
  }else add('MO-T7-021',at,'Alvo exige prefixo tipo: ou relacao:');
 });
 for(const a of oblig) if(!req.has(a))add('MO-T7-022','$.ent.exigencias','Fundamentação abstrata ausente para '+a);
 // Verificação da Ontologia é porta separada; o metamodelo não inventa conceitos.
 if(referenciaConceitual){
   if(typeof referenciaConceitual!=='function')add('MO-T7-023','$.ontologia','Porta de ontologia inválida');
   else {
    try{
     const r=referenciaConceitual({tipos:[...types.values()],relacoes:[...rels.values()],
       versao:eot.ontologia_versao});
     if(!obj(r)||r.conforme!==true)add('MO-T7-024','$.ontologia','Correspondência semântica não demonstrada');
    }catch{add('MO-T7-024','$.ontologia','Correspondência semântica indisponível');}
   }
 }else add('MO-T7-025','$.ontologia','Fonte semântica não conectada: verificação incompleta');
 return {conforme:d.length===0,diagnosticos:d,hash:d.length?null:digest(pacote),
   metamodelo:METAMODELO_T7,alcance:'CONFORMIDADE_ESTRUTURAL_EM_LABORATORIO'};
}
