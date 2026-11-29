# CIVITAS — Matriz Executiva UC-CIV-001 a UC-CIV-015

**Versão:** 0.1 — acompanhamento técnico, 27/11/2026. **Não altera narrativas homologadas.**
**Fontes:** narrativas UC-CIV-001…015, Matriz de Dependências e Matriz de Componentes e Serviços v0.1, A107-EOB v0.3.0, ESP/DEC A103 homologadas até CS04-001.
**Leitura:** a execução parcial de um componente **não** comprova conclusão do Caso de Uso.

| UC | Resultado esperado | Situação verificada | Dependência / próximo resultado concreto |
|---|---|---|---|
| 001 | EOT constituídas, importadas, validadas e utilizadas | T5/T6 validados; **T7 implementa metamodelo mínimo CANDIDATO e verificador com porta v20, 59 testes CI**; UC não concluído | Homologar gramática/restrições do Metamodelo, MT-BR, importação oficial, autoria e controle de versões durável |
| 002 | ENT/ENI, correspondência normativa e fundamentos | T5/T6; **T7 verifica exigências abstratas associadas a tipos e relações** em laboratório; UC não concluído | A108-BDN, normas concretas, ENI e análise de pertinência normativa; MT-BR pendente |
| 003 | Ontologia de Referência e verificação de realização | A107-EOB v0.3.0; T6 rede v20 derivada; **T7 conecta porta de verificação referencial v20**; UC não concluído | Compatibilidade semântica substantiva, historicidade/determinação progressiva e versão canônica computacional |
| 004 | Organização incorporada à estrutura estatal | ESP-A103-CE01-001, DAT-001, DEC-001 e CS04-001 homologados; **A103 não operacional** | Identidade, registro e publicação em serviço proprietário com evidência legítima; depende de UC-001–003 |
| 005 | Organização habilitada como cliente e GOI designado | Narrativa homologada; fluxo A102/A103 pendente | CS-05, C101/C103 e **UC-007** para identidade de Pessoa |
| 006 | CM-01 a CM-04 cumpridas e Marco A autorizado por ato competente | Regras A107 e contrato simulado CE-01 para CM01-R01; **sem autorização real** | UC-005, UC-007, A103/A108/C302/C309 e ato distinto do Administrador |
| 007 | Pessoa acreditada publicamente, IDUP e raiz de confiança | Narrativa/planejamento, sem serviço implementado neste ciclo | Contratos C101-PES, C102-CDI e C103-IEA |
| 008 | Acreditação privada por agente competente | Narrativa/planejamento | UC-007 e competência pública verificável |
| 009 | Sistemas Estruturantes habilitados | Narrativa/planejamento | UC-006, identidade/legitimidade de responsáveis |
| 010 | Estrutura concreta e competências | Narrativa/planejamento | UC-006, UC-009, C302-EOR/C309-NEC |
| 011 | Cargos e funções fundamentados | Narrativa/planejamento | UC-010 |
| 012 | Registros funcionais importados e documentados | Narrativa/planejamento | UC-009–011; UC-013/014 para conclusão documental |
| 013 | Arquivo Público habilitado | Narrativa/planejamento | UC-009/010, C301-RDI |
| 014 | Documentos referenciáveis, custodiados e recuperáveis | Narrativa/planejamento | UC-013, C301-RDI |
| 015 | IDUP ligado a registro funcional, Credencial S | Narrativa/planejamento | UC-007/008 e UC-012, C313/C101/C102 |

## Sequenciamento

- **I1 (UC-001 a UC-004):** modelos organizacionais e normativos, ontologia e incorporação institucional.
- **I2 (UC-007, UC-005 e UC-006):** Pessoas, cliente/GOI, CM-01 a CM-04 e autorização de Marco A. **UC-007 é dependência funcional do GOI/Mandatário**, não pode ser omitido.
- **I3 (UC-009 a UC-011):** sistemas, estrutura, cargos e funções.
- **I4 (UC-013 e UC-014):** arquivo e documentos.
- **I5 (UC-012 e UC-015):** registros funcionais e Credencial S.
- **I6 (UC-008):** acreditação privada com agente competente e raiz pública de confiança.

## Plano de avanço autônomo e critérios

| Ordem | Entrega | Critério verificável | Restrição |
|---|---|---|---|
| T0 | Matriz e rastreabilidade por UC | Estado/entregas/pendências explícitos | Nenhum UC concluído sem prova ponta a ponta |
| T1 | Protótipo A103 em memória e testes | Propostas, identidade, versionamento, idempotência, retificações e registros marcados SIMULADO | Não é CS-04 institucional real |
| T2 | **Laboratório de persistência A103 — código integrado à main; PostgreSQL CI aprovado** | PostgreSQL 18 temporário, migração, rollback, atomicidade, idempotência, versões e outbox testados em CI (PR #9) | **Somente SIMULADO**; sem execução no banco local, sem fonte/autoridade real; ESP-A103-CS04-002 (PR #7) continua não homologada |
| T3 | **Fronteira de confiança A103 — laboratório simulado validado** | Duplo atestado Ed25519 com separação de papéis, hash do comando, escopo, audiência, tempo e negação antes de persistir; CI Linux, Windows e PostgreSQL aprovada (PR #11) | **Não é autorização/origem institucional real**, falta C103-IEA, UC-007, identidade/competência jurídica, revogação, proteção do perímetro e cadeia de custódia |
| T4 | **Integração A103 → CE-01 → A107 implementada em laboratório (PR #13)** | **34 testes A103 + 19 testes A107**, sem falhas/ignorados em PostgreSQL 18 de CI; CM01-R01 atendida **apenas com fonte SIMULADA** | Fonte/autoridade/custódia reais e C103-IEA/UC-007 ausentes; CM-01 completa/Marco A não autorizados |
| T5 | **Laboratório EOT/ENT de importação, validação e versão** | **20/20 testes em Linux e Windows**; correspondência EOT/ENT, exigências abstratas, bloqueios de modelo e referência ao vocabulário fictício (PR #15) | Não há EOT/ENT/ontologia reais, A108-BDN, ENI ou verificação ontológica substantiva; UC-001–003 ainda não concluídos |
| T6 | **Referência computacional parcial da Ontologia v20** | Extração rastreada de 158 conceitos e 247 relações; **36/36 testes em Linux/Windows**; confronto estrutural de EOT/ENT com conceitos e triplas da rede (PR #17) | Metamodelo nativo computacional ausente; MT-BR matriz v0.1 explicitamente não homologada; verificação semântica/jurídica real pendente |
| T7 | **Metamodelo Organizacional nativo — proposta computacional** | ESP-A107-MO-001 **NÃO HOMOLOGADA**; código em laboratório; **59/59 testes Linux/Windows** com regressões T5/T6 (PR #19) | Gramática definitiva, restrições completas, semântica substantiva, identidade/autorização, MT-BR e aplicação institucional pendentes |
| T8 | **Revisão técnica MT-BR v0.1 concluída, sem homologação** | **63/63 linhas examinadas**: 21 referenciais rastreáveis, 21 ajustes técnicos, 21 decisões pendentes; PR #21 e quatro testes de integridade documental aprovados | Cinco grupos D1–D5 requerem deliberação; matriz original MT-BR v0.1 permanece **NÃO HOMOLOGADA** |
| T9 | **MT-BR v0.2 candidato e ensaio de intercâmbio** | Inventário completo de 25 tipos, 18 relações, 20 restrições preservado sem homologação; **projeção somente de 6 tipos + 6 relações** aceita pelos verificadores T7/T6; **79/79 testes Linux/Windows** (PR #23) | 19 tipos, 12 relações e 20 restrições sem projeção; D1–D5, homologação do T7, ENT real, autorizações e importação institucional ainda pendentes |
| T10 (planejado; antigo T6/T7) | Fluxo UC-005/006 e Marco A | Ato de autorização distinto, legitimado e verificável | Depende UC-007, CM-01 a CM-04 e decisão competente |

## Regras de segurança e governança

1. Execução em branches com testes, sem alterar tags, hashes ou regras homologadas.
2. Decisões internas de engenharia compatíveis com o aprovado podem avançar; mudanças de semântica jurídica/ontológica, responsabilidade institucional, autoridade decisória, dados reais, implantação ou produção exigem aprovação.
3. Dados simulados jamais serão apresentados ou aceitos como evidência real; falta de evidência não se converte em prova negativa.
4. Cada relatório deve indicar **UC afetado, efetivamente executado, testes, limites e próximos bloqueios**.
5. O PR #7 e seu inventário físico permanecem **proposta, não homologação por inferência**.

**Estado geral:** nenhum dos UC-001 a UC-015 foi demonstrado completo ponta a ponta. A107-EOB possui componente parcial testado; A103-GEP possui T1 em memória e T2/T3 simulados com integração PostgreSQL e verificações criptográficas de laboratório, sem constituição institucional real nem controle C103-IEA.


## Registro de execução T2 — 27/11/2026

- **UC relacionado:** UC-CIV-004, recorte técnico de CS-04, sem conclusão do caso de uso.
- **Entrega:** `plataforma/a103-gep/db/migrations/001_a103_t2_simulacao.sql` e `src/pg-simulacao.js`; migração propositalmente manual e restrita a laboratório.
- **Validação:** PR #9 integrado à `main`, commit `7a93194`; PostgreSQL 18 real em GitHub Actions temporário — [integração aprovada](https://github.com/MGlienke/CIVITAS/actions/runs/45937101878). Testes sem banco em Linux e Windows — [aprovados](https://github.com/MGlienke/CIVITAS/actions/runs/45937101811).
- **O que permanece ausente:** proposta/revisão de constituição institucional real, autorização C103-IEA, custódia documental e normas autoritativas externas, snapshot bitemporal completo, CE-01 com fonte real, Marco A e implantação no PostgreSQL local.
- **Delimitação:** PR #7 mantém situação documental de proposta; T2 não valida juridicamente registros nem representa autorização para produção.


## Registro de execução T3 — 27/11/2026

- **UC relacionado:** UC-CIV-004, recorte de CS-04; reflexos futuros em UC-005/006 e dependência de UC-007. Nenhum UC encerrado.
- **Entrega:** `src/confianca-t3.js` e testes unitários/integrados no diretório `plataforma/a103-gep`, com dois atestados Ed25519 independentes de laboratório: autorização da operação e procedência das referências. Identidade extraída do atestado verificado, sem confiar em campo de principal no comando.
- **Validação:** PR #11 integrado à `main`, commit `4fcd00d`. [Linux/Windows aprovados](https://github.com/MGlienke/CIVITAS/actions/runs/45937605993) e [PostgreSQL 18 temporário aprovado](https://github.com/MGlienke/CIVITAS/actions/runs/45937606045).
- **Critérios verificados:** assinatura inválida, emissor/papel incorreto, expiração, audiência ou escopo divergente, alteração do comando/prova, negativa antes de consultar o banco, aceitação de atestado duplo válido **somente em SIMULADO**, e idempotência no PostgreSQL de teste.
- **Bloqueios para T3 real:** serviço de identidade C103-IEA, acreditação pública/IDUP (UC-007), autoridade/competência jurídica, canais autenticados e segregação de privilégios, revogação e replay distribuído, custódia e validade das referências institucionais. O T2 pode ser chamado diretamente no laboratório e **não é uma fronteira segura de produção**.
- **Sem mudança de baseline:** PR #7 é proposta não homologada, A107 v0.3.0 permanece intacto, e nenhum dado simulado é prova real ou autorização de Marco A.


## Registro de execução T4 — 27/11/2026

- **UC relacionado:** UC-CIV-004, fluxo técnico de laboratório de registro publicado → consulta A103 → CE-01 → avaliação A107; também recorte CM01-R01 de UC-CIV-006, **não** conclusão de nenhum dos dois UC.
- **Entrega:** `plataforma/a103-gep/src/ce01-porta-laboratorio.js` + `tests/integration-ce01-a107-t4.test.js`; usa o `AdaptadorCe01A103` e o motor de regras A107 **sem modificação de seu código**.
- **Validação efetiva:** PR #13 integrado à `main`, commit `c0b1e10`. [PostgreSQL 18 + testes A103 34/34, testes A107 19/19, sem SKIP](https://github.com/MGlienke/CIVITAS/actions/runs/45938522091); Linux e Windows [aprovados](https://github.com/MGlienke/CIVITAS/actions/runs/45938522025); regressão T2/T3 PostgreSQL [aprovada](https://github.com/MGlienke/CIVITAS/actions/runs/45938522003).
- **Resultado do laboratório:** fato/manifesto SIMULADOS permitiram `CM01-R01 = ATENDIDA` **apenas no harness de teste**; resultado agregado `INDETERMINADA`, elegibilidade `VERIFICACAO_PENDENTE`. O resultado **não foi persistido no A107** e não autoriza Marco A.
- **Negativas:** ausência de identidade não gera prova negativa; consulta anterior à publicação não demonstra existência pretérita; acesso negado provoca `A107E0002`; não há autenticação institucional real.
- **Próximo trabalho (T5):** fontes EOT/ENT/ontologia e dependências institucionais reais, sem afirmar autenticidade de uma prova de laboratório. PR #7 continua proposta técnica não homologada.


## Registro de execução T5 — 27/11/2026

- **UC relacionados:** UC-CIV-001 (modelos EOT), UC-CIV-002 (ENT e exigências abstratas) e UC-CIV-003 (referências ao vocabulário ontológico). **Nenhum está concluído fim a fim.**
- **Entrega:** `plataforma/a107-modelos-lab` — protótipo independente com formato de intercâmbio `CIVITAS-T5-LAB-1` **não definitivo**, importação conjunta EOT/ENT, verificador estrutural, relatórios de inconsistências, registro por versão em memória e bloqueio de desativação de modelo com vínculos simulados.
- **Validação:** PR #15 integrado à `main`, commit `fd4f4f4`; [20/20 testes aprovados, 0 falhas e 0 ignorados em Linux e Windows](https://github.com/MGlienke/CIVITAS/actions/runs/45938887250).
- **Distinção essencial:** o vocabulário ontológico usado no T5 é **fixture**, não a Ontologia de Referência; regras de tipos e exigências não verificam a suficiência jurídica de normas concretas. O MT-BR e os contratos proprietários reais A107/A108 permanecem ausentes.
- **Sem mudança operacional:** A107-EOB v0.3.0, A103-GEP, A108, C103-IEA, evidências reais, PostgreSQL local e Marco A não foram modificados pelo T5.
- **Próxima etapa recomendada:** substituir gradualmente fixtures por metamodelo e ontologia de referência efetivamente versionados; fechar interoperabilidade A107/A108 e preservar autoria e trilha antes de habilitar modelos institucionais reais.


## Registro de execução T6 — 27/11/2026

- **Escopo efetivo:** UC-CIV-001/002/003. Não se tratou do Marco A; a antiga linha de planejamento `T6 — Fluxo UC-005/006` foi **renumerada para T7** para corresponder ao incremento T6 efetivamente executado e evitar colisão de nomenclatura.
- **Fonte primária:** `CIVITAS - Rede Ontologica - v20.md` (Biblioteca; rede conceitual/relacional v20 aprovada). Derivado `plataforma/a107-modelos-lab/referencias/ontologia_v20_extracao_t6.json`: **158 conceitos, 247 relações distintas**, extraídos das seções 3 e 5, sem alterar a fonte.
- **Fonte complementar examinada:** `CIVITAS_MT_BR_Matriz_Relacoes_Restricoes_v0_1.xlsx` (Biblioteca), painel com 25 tipos/categorias, 18 relações, 20 restrições e aviso **PROPOSTA NÃO HOMOLOGADA**. A aprovação das cinco decisões MT-BR **não homologa** toda a matriz.
- **Implementação:** `src/referencia-v20.js` confere identificadores estáveis e triplas da rede contra um par EOT/ENT **SIMULADO**, sem inferir relações ou autorizar tipo organizacional real.
- **Validação:** PR #17 integrado à `main`, commit `e99cf77`. [CI Linux/Windows: 36/36 testes aprovados, sem falhas e sem SKIP](https://github.com/MGlienke/CIVITAS/actions/runs/45939504161).
- **Limites/pendências:** o metamodelo organizacional nativo computacional não foi identificado como baseline pronto; matriz MT-BR requer revisão/homologação própria; não há serviço oficial A108 nem compatibilidade semântica plena. Fonte original v20 ainda não está versionada no Git com hash original; seu derivado é artefato auxiliar, não nova ontologia canônica.
- **Relatório de fontes:** [RELATORIO_T6_FONTES_ONTOLOGIA_MTBR_v0_1.md](RELATORIO_T6_FONTES_ONTOLOGIA_MTBR_v0_1.md).


## Registro de execução T7 — 29/11/2026

- **UC relacionados:** UC-CIV-001 (principal), UC-CIV-002/003 (dependências). **Nenhum UC integralmente concluído.**
- **Especificação candidata:** `docs/revisoes/ESP-A107-MO-001_Metamodelo_Organizacional_Nativo_v0_1_PROPOSTA.md` — **PROPOSTA NÃO HOMOLOGADA**, preservando as narrativas e Q-01…Q-06 do UC-001.
- **Implementação de laboratório:** `plataforma/a107-modelos-lab/src/metamodelo-t7.js`, com envelope experimental, elementos EOT/ENT e restrições declarativas candidatas, porta T6 da Ontologia v20 e relatórios diagnósticos. Sem instâncias reais e sem vincular autorização institucional.
- **Validação:** PR #19 integrado à `main`, commit `7ea4b0b`. [GitHub Actions: Linux e Windows, 59/59 testes aprovados, 0 falhas e 0 SKIP](https://github.com/MGlienke/CIVITAS/actions/runs/46310471823). O primeiro ciclo detectou tratamento inadequado de predicados textuais; corrigido e revalidado.
- **Pendências de domínio:** categorias/gramática do metamodelo, restrições estruturais de aplicação geral, procedimentos de conformidade semântica substantiva e identidade/autorização; o MT-BR v0.1 permanece explicitamente **PROPOSTA NÃO HOMOLOGADA**.
- **Sequência de planejamento atualizada:** T8 revisão MT-BR, T9 importação tipológica, T10 retomada do Marco A após suas dependências. Renumeração evita reutilização do nome T7 para dois objetivos diferentes.
- **Sem mudança operacional:** A107-EOB v0.3.0, A103, A108, PostgreSQL local e dados institucionais não foram alterados por este incremento.


## Registro de execução T8 — 29/11/2026

- **UC relacionados:** UC-CIV-001, UC-CIV-002, UC-CIV-003; todos permanecem parcialmente implementados.
- **Fonte examinada:** `CIVITAS_MT_BR_Matriz_Relacoes_Restricoes_v0_1.xlsx` da Biblioteca, que se declara **PROPOSTA NÃO HOMOLOGADA** e explicita que cinco decisões MT-BR aprovadas não equivalem à homologação de todas as linhas.
- **Relatório:** `docs/revisoes/REV-T8-MT-BR-001_Revisao_Tipos_Relacoes_Restricoes_v0_1.md` — 25 tipos, 18 relações, 20 restrições analisados individualmente com ID, achado e encaminhamento. Classes: R=referência rastreável, A=ajuste técnico, D=decisão pendente; **nenhuma classe representa homologação**.
- **Resultado:** 21 R, 21 A, 21 D; cinco blocos prioritários para decisão do autor (D1–D5) antes de promover MT-BR à plataforma.
- **Teste:** [CI de integridade T8 — quatro testes aprovados](https://github.com/MGlienke/CIVITAS/actions/runs/46310992868), garantindo 63 IDs e não homologação; PR #21 integrado à `main` no commit `6a25ac4`.
- **Fontes jurídicas:** EC139/2026 foi conferida em fonte constitucional oficial; análise técnico-normativa integral e atualização da Fundamentação Normativa v7 ainda são pendentes.
- **Sem efeito operacional:** não foram alterados a Ontologia v20, o Metamodelo candidato T7, a planilha MT-BR original, A107, A103, A108, C103, PostgreSQL ou a autorização Marco A.
- **T9:** a importação real do MT-BR deve permanecer bloqueada até homologação pertinente do modelo, do metamodelo e das condições de autorização. Um pacote candidato para testes pode ser preparado separadamente e marcado como simulação.


## Registro de execução T9 — 29/11/2026

- **UC relacionados:** UC-CIV-001/002/003, nenhum concluído integralmente.
- **Fonte original preservada:** `CIVITAS_MT_BR_Matriz_Relacoes_Restricoes_v0_1.xlsx` da Biblioteca continua identificada como **PROPOSTA NÃO HOMOLOGADA**; não houve atualização do arquivo original.
- **Derivado candidato:** `plataforma/a107-modelos-lab/referencias/mt_br_v0_2_candidato_t9.json`, com 63 IDs documentais (25 tipos, 18 relações, 20 restrições), classes T8 e notas de correções propostas sem sobrescrever o conteúdo original. As pendências D1–D5 continuam abertas.
- **Implementação:** `src/mtbr-t9.js` valida o inventário e projeta **somente seis tipos e seis relações** (referências diretamente conferíveis na rede v20) para o laboratório de verificação estrutural T7 e correspondência T6. As demais **19 categorias/tipos, 12 relações e 20 restrições** ficam fora da projeção; **não** são declaradas válidas, rejeitadas definitivamente ou homologadas.
- **ENT do laboratório:** categorias de documento sintéticas e abstratas, sem normas concretas e sem Serviço A108-BDN. Aprovação de teste não equivale a fundamentação normativa.
- **Validação:** PR #23 integrado à `main`, commit `6783ceb`; [GitHub Actions — 79/79 testes em Linux e Windows, 0 falhas e 0 ignorados](https://github.com/MGlienke/CIVITAS/actions/runs/46311549674). Isso comprova integridade do inventário candidato e **somente** a projeção selecionada.
- **Pendências para modelo real:** homologar o Metamodelo T7, resolver D1–D5, homologar a EOT/ENT pertinentes, estabelecer formato e canal de importação oficiais, autorização de Administrador e trilha durável. Nenhuma instância concreta/Marco A foi criada ou autorizada.
- **Próxima prioridade recomendada:** formular as decisões conceituais D1–D5 com propostas comparadas e rastreáveis antes de expandir a projeção para o MT-BR integral ou transformar a importação de laboratório em operação institucional.
