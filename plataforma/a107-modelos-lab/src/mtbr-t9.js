/**
 * T9 — projeção experimental do MT-BR candidato para o Metamodelo T7.
 * Fonte: MT-BR v0.1 + revisão T8. NUNCA converte as 63 linhas em modelo
 * validado automaticamente. Apenas um subconjunto de conceitos/triplas
 * ontológicos explícitos entra no ensaio (whitelist fechada e auditável).
 */
import {verificarModeloT7,METAMODELO_T7} from './metamodelo-t7.js';
import {validarParContraReferenciaV20} from './referencia-v20.js';

const tiposPermitidos=new Map([
 ['TBR-001','CON-005'],
 ['TBR-002','CON-010'],
 ['TBR-007','CON-009'],
 ['TBR-011','CON-011'],
 ['TBR-014','CON-012'],
 ['TBR-015','CON-013'],
]);
const relacoesPermitidas=new Map([
 ['REL-001',['TBR-001','organiza-se em','TBR-002']],
 ['REL-003',['TBR-001','organiza-se em','TBR-007']],
 ['REL-006',['TBR-002','organiza-se por meio de','TBR-011']],
 ['REL-007',['TBR-007','organiza-se por meio de','TBR-011']],
 ['REL-008',['TBR-011','compreende','TBR-015']],
 ['REL-009',['TBR-011','compreende','TBR-014']],
]);
const idSet=(a,prefix)=>Array.isArray(a)&&a.length===prefix.length&&
 new Set(a.map(x=>x?.id)).size===a.length&&prefix.every(x=>a.some(y=>y.id===x));
const serial=(prefix,n)=>Array.from({length:n},(_,i)=>prefix+'-'+String(i+1).padStart(3,'0'));
const onlyTest=a=>a?.ambiente==='SIMULADO'&&a.situacao==='PROPOSTA_NAO_HOMOLOGADA';
const invalid=code=>({conforme:false,estado:'BLOQUEADO',codigo:code,projecao:null});
const tx=map=>[...map.keys()];
// IDs no pacote técnico T7 não admitem hífen; os IDs da fonte são preservados no inventário.
const tech=id=>id.replace('-', '_');
const tbrIds=serial('TBR',25),relIds=serial('REL',18),rstIds=serial('RST',20);

/** Confere a integridade e o caráter não homologado do candidato antes de projetar. */
export function validarInventarioT9(candidato){
 if(!onlyTest(candidato)||candidato.identificador!=='CIVITAS-MT-BR-T9-CANDIDATO'||
    candidato.versao!=='v0.2-candidata'||candidato.origem?.situacao!=='PROPOSTA_NAO_HOMOLOGADA')
   return invalid('T9E001');
 if(!idSet(candidato.tipos,tbrIds)||!idSet(candidato.relacoes,relIds)||!idSet(candidato.restricoes,rstIds))
   return invalid('T9E002');
 const all=[...candidato.tipos,...candidato.relacoes,...candidato.restricoes];
 if(all.some(x=>x.situacao!=='CANDIDATO_NAO_HOMOLOGADO'||
       !['R','A','D'].includes(x.classe_t8)))
   return invalid('T9E003');
 const pend=candidato.pendencias_conceituais;
 if(!Array.isArray(pend)||pend.length!==5||
    !['D1','D2','D3','D4','D5'].every(x=>pend.includes(x)))return invalid('T9E004');
 for(const [id,ref] of tiposPermitidos) {
  const tipo=candidato.tipos.find(t=>t.id===id);
  if(!tipo||!tipo.nome||tipo.classe_t8!=='R')return invalid('T9E005');
  if(id==='TBR-001'&&tipo.conceito_ref_proposto!==ref)return invalid('T9E006');
 }
 for(const [id,[origem,predicado,destino]] of relacoesPermitidas){
  const r=candidato.relacoes.find(x=>x.id===id);
  const a=candidato.tipos.find(x=>x.id===origem)?.nome;
  const b=candidato.tipos.find(x=>x.id===destino)?.nome;
  if(!r||r.classe_t8!=='R'||r.origem!==a||r.destino!==b||
     r.predicado_original!==predicado)return invalid('T9E007');
 }
 // O ajuste REL-011 é proposta, NÃO é relação ontológica homologada no MT-BR.
 const pred=candidato.relacoes.find(r=>r.id==='REL-011');
 if(pred?.predicado_original!=='compõe-se de'||pred?.predicado_proposto!=='composta por')
   return invalid('T9E008');
 const syst=candidato.tipos.find(x=>x.id==='TBR-024');
 if(syst?.conceito_ref_proposto!=='CON-016'||syst.classe_t8!=='D')
   return invalid('T9E009');
 return {conforme:true,estado:'INVENTARIO_TECNICO_CONFERIDO',
  contagens:{tipos:25,relacoes:18,restricoes:20},
  alcance:'CONFERENCIA_DE_INVENTARIO_NAO_HOMOLOGACAO'};
}

/** Projeção de seis conceitos e seis relações diretamente verificáveis v20. */
export function projetarParExperimentalT9(candidato){
 const check=validarInventarioT9(candidato);
 if(!check.conforme)return check;
 const tipos=tx(tiposPermitidos).map(id=>({
  id:tech(id),conceito_ref:tiposPermitidos.get(id),exige_fundamentacao:true
 }));
 const relacoes=tx(relacoesPermitidas).map(id=>{
  const [origem,predicado,destino]=relacoesPermitidas.get(id);
  return {id:tech(id),origem:tech(origem),destino:tech(destino),predicado,exige_fundamentacao:true};
 });
 const exigencias=[
  ...tipos.map(t=>({id:'EXP_'+t.id,alvo:'tipo:'+t.id,
       tipo_documento:'ExigenciaAbstrataExperimental'})),
  ...relacoes.map(r=>({id:'EXP_'+r.id,alvo:'relacao:'+r.id,
       tipo_documento:'ExigenciaAbstrataExperimental'}))
 ];
 const pacote={formato:'CIVITAS-MO-T7-LAB-1',ambiente:'SIMULADO',
  metamodelo:{id:METAMODELO_T7.id,versao:METAMODELO_T7.versao},
  eot:{id:'EOT_MTBR_T9_SUBCONJUNTO_TESTE',versao:'v0.2.lab',
   ontologia_versao:'v20',tipo_raiz:'TBR_001',
   tipos,relacoes,restricoes:[]},
  ent:{id:'ENT_MTBR_T9_SUBCONJUNTO_TESTE',versao:'v0.2.lab',
   eot_id:'EOT_MTBR_T9_SUBCONJUNTO_TESTE',eot_versao:'v0.2.lab',
   ontologia_versao:'v20',exigencias}};
 return {estado:'PROJECAO_SIMULADA',conforme:true,pacote,
  cobertura:{tipos:tx(tiposPermitidos),relacoes:tx(relacoesPermitidas),
   restricoes:[],excluidos:{tipos:19,relacoes:12,restricoes:20}},
  ressalva:'SUBCONJUNTO_DE_REFERENCIAS_NAO_MTBR_HOMOLOGADO'};
}

/** Integra o laboratório T7 com a verificação factual T6 sem reclassificação jurídica. */
export function verificarProjecaoT9(candidato,referenciaV20){
 const projected=projetarParExperimentalT9(candidato);
 if(!projected.conforme)return projected;
 const p=projected.pacote;
 const porta=({tipos,relacoes,versao})=>{
  const probe={formato:'CIVITAS-T6-LAB-1',ambiente:'SIMULADO',
   eot:{...p.eot,tipos,relacoes,referencia_ontologia:versao},
   ent:{...p.ent,referencia_ontologia:versao}};
  const result=validarParContraReferenciaV20(probe,referenciaV20);
  return {conforme:result.conforme};
 };
 const avaliacao=verificarModeloT7(p,{referenciaConceitual:porta});
 return {estado:avaliacao.conforme?'VERIFICADO_SOMENTE_EM_LABORATORIO':'REPROVADO_EM_LABORATORIO',
  conforme:avaliacao.conforme,diagnosticos:avaliacao.diagnosticos,
  cobertura:projected.cobertura,hash:avaliacao.hash,
  ressalva:'NAO_HOMOLOGA_MODELO_TIPOLOGICO_NEM_EXIGENCIAS_NORMATIVAS'};
}
