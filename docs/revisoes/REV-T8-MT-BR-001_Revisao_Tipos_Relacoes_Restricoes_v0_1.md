# CIVITAS — T8 — Revisão sistemática do MT-BR v0.1

**Versão da revisão:** 0.1 • **29/11/2026** • **ANÁLISE TÉCNICA — NÃO HOMOLOGADA**  
**UC relacionados:** UC-CIV-001 (tipologia), UC-CIV-002 (exigências normativas), UC-CIV-003 (correspondência ontológica).  
**Matriz examinada:** `CIVITAS_MT_BR_Matriz_Relacoes_Restricoes_v0_1.xlsx`, Biblioteca CIVITAS, seis abas (PAINEL, TIPOS, RELACOES, RESTRICOES, DECISOES, FONTES). O painel declara expressamente **PROPOSTA NÃO HOMOLOGADA**.

## Método, classes e limites

Classificação **técnica preliminar** item a item (não confundir com situação jurídica/homologatória):
- **R — Referencial rastreável:** há decisão homologada, narrativa UC ou correspondência conceitual direta que sustenta o princípio do item, **mas a linha não fica automaticamente homologada**.
- **A — Ajuste técnico/representacional:** a linha exige especialização, normalização de predicado, separação de categoria, revisão de referência, operador ou atributo computacional **antes de implementação**.
- **D — Decisão pendente:** a definição de tipo, regra contextual, natureza de vínculo, cardinalidade ou fundamento ainda não pode ser fechada apenas com o conteúdo homologado.

**Regra de julgamento:** a aprovação das decisões MT-BR-001 a 005 não homologa as 63 linhas. Relação textual na rede v20 não constitui, por si, relação tipológica aprovada ou fundamento normativo concreto. O Metamodelo T7 é **CANDIDATO NÃO HOMOLOGADO** e só implementa gramática estrutural mínima. Não se fez inferência sobre normas não lidas da Fundamentação Normativa v7.

## Resumo quantitativo

| Fonte | Linhas | R | A | D |
|---|---:|---:|---:|---:|
| Tipos/categorias | 25 | 6 | 12 | 7 |
| Relações | 18 | 6 | 6 | 6 |
| Restrições | 20 | 9 | 3 | 8 |
| **Total** | **63** | **21** | **21** | **21** |

**Esses totais medem pendências de revisão, NÃO percentual de conformidade ou taxa de homologação.**

## Tipos e categorias

| ID | Elemento da matriz v0.1 | Classe | Achado crítico | Encaminhamento proposto |
|---|---|:---:|---|---|
| TBR-001 | Estado | **R** | Raiz Estado prevista; referência CON-008 aponta para Norma Jurídica, não Estado. | Corrigir referência conceitual para CON-005; conservar constitucionalidade como fundamento distinto. |
| TBR-002 | Ente Federativo | **R** | Ente Federativo em CON-010; distingue-se de Estado. | Manter referência; explicitar que é tipo, não instância. |
| TBR-003 | União | **A** | Especialização União decorre da decisão MT-BR-001, mas não é relação ontológica literal v20. | Representar herança taxonômica separada de predicados da rede. |
| TBR-004 | Estado-membro | **A** | Estado-membro não equivale à raiz Estado; especialização proposta. | Separar códigos de tipo e conceito ontológico genérico. |
| TBR-005 | Distrito Federal | **A** | Distrito Federal possui regime de competências específico. | Definir especialização e restrições contextuais sem presumir equivalência a Estado-membro. |
| TBR-006 | Município | **A** | Município é especialização tipológica com restrição à dimensão Judiciário. | Implementar regra contextual, sem inferir poder judiciário municipal. |
| TBR-007 | Poder de Estado | **R** | Poder de Estado está definido em CON-009; dimensão distinta de ente. | Manter distinção estruturante. |
| TBR-008 | Executivo | **A** | Executivo é especialização tipológica, não nó autônomo da ontologia v20 necessariamente. | Exigir vínculo com Poder de Estado e condição de esfera. |
| TBR-009 | Legislativo | **A** | Legislativo é especialização tipológica proposta. | Modelar especialização sem confundir com órgão ou entidade. |
| TBR-010 | Judiciário | **A** | Judiciário como especialização exige restrições de esfera e de competência. | Não instanciar no município; separar alcance territorial de titularidade. |
| TBR-011 | Administração Pública | **R** | Administração Pública consta da rede v20 (CON-011). | Manter conceito distinto de entidade e órgão. |
| TBR-012 | Administração Direta | **A** | Administração Direta é categoria organizacional, não sinônimo de Órgão Público. | Usar classificação, não especialização automática de órgão. |
| TBR-013 | Administração Indireta | **A** | Administração Indireta é categoria organizacional, não sinônimo de Entidade Pública. | Separar categoria e entidade institucional. |
| TBR-014 | Entidade Pública | **R** | Entidade Pública é pessoa jurídica em CON-012. | Manter distinção jurídica diante de Órgão Público. |
| TBR-015 | Órgão Público | **R** | Órgão Público é unidade de entidade, conforme CON-013. | Não atribuir personalidade jurídica distinta por simples cadastro. |
| TBR-016 | Autarquia | **A** | Autarquia existe na v20; especialização MT-BR precisa operador taxonômico próprio. | Não interpretar a relação semântica como herança computacional automática. |
| TBR-017 | Fundação Pública | **D** | A categoria Fundação Pública exige qualificação do regime jurídico específico. | Definir subcategorias/atributos obrigatórios e limites de inferência. |
| TBR-018 | Empresa Pública | **A** | Empresa Pública é conceito v20; atributos de controle/regime não estão formalizados no metamodelo. | Adicionar qualificações específicas condicionadas à fonte normativa. |
| TBR-019 | Sociedade de Economia Mista | **A** | Sociedade de Economia Mista consta da v20; especialização precisa contrato próprio. | Definir regime de controle e distinção de outras entidades. |
| TBR-020 | Instituição constitucional de posição própria | **D** | Categoria auxiliar ‘Instituição constitucional de posição própria’ está marcada sujeita a revisão. | Decidir se é categoria classificatória, posição institucional ou tipo. |
| TBR-021 | Ministério Público | **D** | Ministério Público foi lançado como tipo institucional candidato. | Definir posicionamento sem classificá-lo como quarto Poder ou presumir hierarquia. |
| TBR-022 | Defensoria Pública | **D** | Defensoria Pública é tipo candidato com autonomia constitucional específica. | Definir qualificação e posição antes da homologação de tipo. |
| TBR-023 | Tribunal de Contas | **D** | Tribunal de Contas é tipo candidato; EC139/2026 requer leitura por categoria e esfera. | Definir categoria institucional e efeito da EC139 sem inferir subordinação. |
| TBR-024 | Sistema Estruturante | **D** | Sistema Estruturante é transversal; referência CON-011 é Administração Pública, enquanto CON-016 identifica Sistema Estruturante. | Corrigir referência e decidir se entra na EOT como tipo ou como domínio transversal. |
| TBR-025 | Território Federal | **D** | Território Federal é ‘tipo a avaliar’ e não ente autônomo. | Decidir posição taxonômica própria sem tratá-lo como ente federativo. |

## Relações

| ID | Elemento da matriz v0.1 | Classe | Achado crítico | Encaminhamento proposto |
|---|---|:---:|---|---|
| REL-001 | Estado → organiza-se em → Ente Federativo | **R** | Tripla Estado → organiza-se em → Ente Federativo consta da v20. | Preservar predicado e ausência de hierarquia implícita. |
| REL-002 | Ente Federativo → especializa-se em → União  /  Estado-membro  /  Distrito Federal  /  Município | **A** | ‘especializa-se em’ é taxonomia de modelo, não tripla literal da rede. | Converter para relação de especialização tipológica e definir semântica. |
| REL-003 | Estado → organiza-se em → Poder de Estado | **R** | Tripla Estado → organiza-se em → Poder de Estado consta da v20. | Preservar a dimensão Poder distinta da federação. |
| REL-004 | Poder de Estado → especializa-se em → Executivo  /  Legislativo  /  Judiciário | **A** | Especialização Executivo/Legislativo/Judiciário está no MT-BR, não equivale a tripla ontológica. | Criar regra taxonômica, não alterar a Ontologia. |
| REL-005 | Ente Federativo → possui organização de → Poder de Estado | **D** | Vínculo ‘possui organização de’ é proposta e depende da esfera federativa. | Especificar cardinalidade e regra de ausência de Judiciário municipal. |
| REL-006 | Ente Federativo → organiza-se por meio de → Administração Pública | **R** | Tripla Ente Federativo → organiza-se por meio de → Administração Pública consta da v20. | Preservar o predicado textual original. |
| REL-007 | Poder de Estado → organiza-se por meio de → Administração Pública | **R** | Tripla Poder de Estado → organiza-se por meio de → Administração Pública consta da v20. | Não derivar sujeição entre Poderes. |
| REL-008 | Administração Pública → compreende → Órgão Público | **R** | Tripla Administração Pública → compreende → Órgão Público consta da v20. | Preservar distinção órgão/entidade. |
| REL-009 | Administração Pública → compreende → Entidade Pública | **R** | Tripla Administração Pública → compreende → Entidade Pública consta da v20. | Não confundir categoria Direta/Indireta com pessoa jurídica. |
| REL-010 | Entidade Pública → especializa-se em → Autarquia  /  Fundação Pública  /  Empresa Pública  /  Sociedade de Economia Mista | **A** | ‘especializa-se em’ é decisão tipológica, não predicado literal v20. | Representar especialização separada do vínculo semântico de compreensão. |
| REL-011 | Entidade Pública → compõe-se de → Órgão Público | **A** | Na v20: Entidade Pública → ‘composta por’ → Órgão Público; planilha usa ‘compõe-se de’. | Normalizar somente no MT-BR, sem mudar a fonte v20, após conferência. |
| REL-012 | Entidade Pública → vincula-se institucionalmente a → Órgão ou organização competente | **D** | ‘vincula-se institucionalmente a’ não define tipo de tutela/supervisão/hierarquia. | Exigir modalidade/fundamento jurídico específico antes de autorização. |
| REL-013 | Administração Pública → classifica-se quanto à organização em → Administração Direta  /  Administração Indireta | **A** | Classificação Direta/Indireta foi proposta, não tripla ontológica de especialização. | Tratar como dimensão classificatória e não como relação entre instâncias. |
| REL-014 | Órgão Público → integra → Estrutura institucional competente | **D** | Destino ‘Estrutura institucional competente’ não está individualizado na ontologia extraída. | Definir tipo de destino e critério de pertencimento. |
| REL-015 | Instituição constitucional → possui regime de → Autonomia funcional/administrativa, quando prevista | **D** | Origem e destino são descrições abertas de regime de autonomia, não tipos fechados. | Modelar autonomia como propriedade juridicamente fundamentada, após decisão. |
| REL-016 | Tribunal de Contas → atua em → Sistema de controle externo | **D** | ‘atua em Sistema de controle externo’ é relação funcional proposta. | Decidir sujeito institucional, contexto e fundamento por esfera. |
| REL-017 | Instituição constitucional → posiciona-se no contexto de → Ente Federativo e arranjo constitucional específico | **D** | ‘posiciona-se no contexto de’ tem destino textual composto e aberto. | Definir posicionamento institucional sem criar hierarquia fictícia. |
| REL-018 | Órgão Público → participa de → Sistema Estruturante | **A** | Tripla Órgão Público → participa de → Sistema Estruturante consta da v20; matriz marca dependência de validação. | Conferir escopo de participação e referenciar CON-016, sem homologação automática. |

## Restrições

| ID | Elemento da matriz v0.1 | Classe | Achado crítico | Encaminhamento proposto |
|---|---|:---:|---|---|
| RST-001 | Instância identifica modelo tipológico e versão | **R** | Identificação do modelo e versão deriva de UC-001 Q-03. | Converter em invariante de identidade e vínculo. |
| RST-002 | Cada estrutura estatal criada tem exatamente uma raiz Estado | **R** | Raiz Estado por estrutura concreta é regra UC-001; não significa apenas um Estado no banco. | Exigir uma raiz por estrutura instanciada, preservando multiplicidade de Estados. |
| RST-003 | Tipos União/Estado-membro/DF/Município especializam Ente Federativo | **A** | Especializações MT-BR-001 aprovadas, mas gramática taxonômica T7 ainda é candidata. | Explicitar mecanismo de especialização e validação. |
| RST-004 | Não permitir Poder Judiciário próprio para Município | **D** | Vedação de Judiciário municipal requer condição de esfera e vínculo contextual. | Formalizar regra e revisar redação normativa aplicável. |
| RST-005 | Poderes distintos não estabelecem subordinação hierárquica entre si | **D** | Independência dos Poderes não significa ausência de controles constitucionais. | Definir exatamente quais relações hierárquicas são proibidas. |
| RST-006 | Vinculação administrativa não deve implicar automaticamente subordinação hierárquica | **D** | Vinculação não determina subordinação hierárquica automaticamente. | Definir modalidades permitidas e evidência jurídica específica. |
| RST-007 | Órgão Público e Entidade Pública são tipos distintos | **R** | Distinção Entidade Pública / Órgão Público corresponde a CON-012 e CON-013. | Preservar invariantes de identidade jurídica. |
| RST-008 | Classificação Direta/Indireta deve ser consistente com a natureza institucional | **D** | Regra Direta/Indireta varia por esfera e regime; DL200 federal não é universal. | Definir qualificação por ente e normas pertinentes. |
| RST-009 | Cada vínculo entre instâncias deve corresponder a relação permitida pelo modelo | **R** | Toda instância deve observar relação permitida pelo modelo, conforme UC-001. | Implementar verificação ao instanciar e manter. |
| RST-010 | Autonomia não pode ser substituída por vínculo de subordinação incompatível | **D** | Autonomia constitucional tem modalidades e limites diferentes. | Exigir natureza específica e fundamento antes de declarar incompatibilidade. |
| RST-011 | Controle externo não configura subordinação hierárquica | **R** | Controle externo não equivale a subordinação; EC139 reforça permanência/essencialidade dos tribunais. | Manter proibição de inferência hierárquica e registrar fonte constitucional. |
| RST-012 | Toda relação/regra brasileira tem fundamento normativo rastreável | **A** | ‘Toda relação/regra brasileira’ deve distinguir norma jurídica de regra técnica. | Separar fundamento jurídico e regra estrutural do metamodelo. |
| RST-013 | Judiciário do DF requer vínculo constitucional específico com União | **D** | Vínculo do Judiciário do DF com União é contextual; redação vigente requer verificação. | Delimitar titularidade, organização e competência antes de codificar. |
| RST-014 | Não instanciar Território Federal como Ente Federativo autônomo | **R** | Território Federal não é ente federativo autônomo conforme a ressalva da matriz. | Manter bloqueio de classificação como ente autônomo; aguardar TBR-025. |
| RST-015 | Tipos organizacionais e instâncias concretas devem permanecer distintos | **R** | Tipos e instâncias distintos, com Brasil como instância, derivam do UC-001. | Impedir instâncias concretas em arquivo de EOT. |
| RST-016 | A forma e o regime jurídico de Fundação Pública exigem qualificação | **D** | Fundação Pública exige regime qualificado por caso. | Decidir atributos e especializações, não criar regime uniforme. |
| RST-017 | Empresa Pública e Sociedade de Economia Mista exigem regime compatível | **A** | EP/SEM precisam de atributos de natureza e regime compatível. | Propor propriedades tipadas, sujeitas a revisão normativa. |
| RST-018 | Ministério Público e Defensoria Pública não são quarto Poder | **R** | MP/Defensoria não devem ser classificados como quarto Poder, segundo decisão MT-BR-005. | Aplicar vedação de inferência classificatória. |
| RST-019 | Tribunais de Contas devem preservar categoria de instituição de controle externo | **D** | EC139 torna tribunais de contas permanentes/essenciais ao controle externo; ‘categoria’ ainda precisa decisão. | Definir categoria institucional sem deduzir localização hierárquica. |
| RST-020 | Não inferir vínculo hierárquico apenas de localização visual em árvore | **R** | Posição visual em árvore não constitui hierarquia; compatível com decisões MT-BR. | Tratar hierarquia somente como relação explícita e fundamentada. |


## Achados transversais prioritários

1. **Correção de referência CON:** TBR-001 remete a `CON-008` (Norma Jurídica) ao representar a raiz **Estado**, cujo identificador conceitual próprio é `CON-005`. TBR-024 cita `CON-011` mas o conceito específico **Sistema Estruturante** é `CON-016`. Preservar também referências normativas distintas.
2. **Predicado não é operador tipológico:** REL-002, REL-004 e REL-010 apresentam `especializa-se em` como taxonomia; não inseri esse predicado na Ontologia v20. REL-011 usa `compõe-se de`, enquanto a v20 registra `Entidade Pública → composta por → Órgão Público`. Normalização deve permanecer no MT-BR, sem editar a rede aprovada.
3. **Instituições de posição própria:** TBR-020…023 e REL-015…017 precisam de decisão sobre a natureza da categoria e o tipo de posicionamento, especialmente para impedir inferências de quarto Poder ou subordinação por arranjo gráfico.
4. **Distinção de níveis:** Direta/Indireta são categorias organizacionais, Órgão/Entidade são tipos institucionais, e Estado/União não são sinônimos. Estrutura de classes/atributos do Metamodelo precisa acomodar distinções.
5. **Fundamentação normativa:** exigir referência a documento não basta para provar pertinência; ENT define exigências abstratas e ENI vincula fundamentos concretos mediante verificação e aprovação (UC-002).
6. **EC nº 139/2026:** referência conferida no [texto oficial da Presidência da República](https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc139.htm), pertinente à permanência e essencialidade dos Tribunais de Contas, **não** autoriza automaticamente um posicionamento hierárquico ou a categoria proposta na matriz.
7. **Não confundir plano técnico com deliberação:** a revisão sugere ajustes, mas não substitui a homologação linha a linha/por grupo nem a adoção do metamodelo candidato T7.

## Pacote de decisões recomendado para o autor

| Prioridade | Decisão a obter | Linhas afetadas | Alternativa técnica preservadora |
|---|---|---|---|
| D1 | A categoria 'Instituição constitucional de posição própria' é tipo próprio, classificação, ou posição? | TBR-020 a 023; REL-015 a 017; RST-010/018/019 | Não instanciar categoria enquanto a taxonomia estiver em aberto |
| D2 | Sistema Estruturante pertence à EOT como tipo institucional ou estrutura transversal associativa? | TBR-024; REL-018 | Manter referência ontológica CON-016 sem inferir instância |
| D3 | Como representar Território Federal sem elevá-lo a ente federativo autônomo? | TBR-025; RST-014 | Separar tipo condicionado à União e proibir classificação como ente autônomo |
| D4 | Quais operadores computacionais serão nativos: especialização, composição, classificação, vínculos e restrições contextuais? | REL-002/004/005/010/012/013/014; RST-003/004/008/013 | Formalizar no Metamodelo T7 somente depois de deliberação |
| D5 | Quais atributos e evidências distinguem os regimes de fundações e instituições autônomas? | TBR-017/020…023; RST-010/016/019 | Exigir manifestação fundamentada, sem pressupor regime uniforme |

## Resultado e continuidade

- **T8 concluiu a revisão analítica e o inventário rastreável das 63 linhas**, mas **não homologou nem importou MT-BR v0.1**.
- **T9 não pode promover essa proposta a EOT oficial** enquanto as decisões D1–D5 estiverem em aberto e o Metamodelo T7 não tiver gramática aprovada.
- Incremento técnico seguro possível: corrigir **somente** referências e produzir uma proposta MT-BR v0.2 em branch, preservando o original v0.1, com campos de proveniência, status e decisão por linha.
- **Sem impacto operacional** sobre A107-EOB v0.3.0, A103, A108, C103-IEA, instâncias reais, PostgreSQL e Marco A.
