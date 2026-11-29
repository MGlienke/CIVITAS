# ESP-A107-MO-001 — Metamodelo Organizacional nativo da CIVITAS

**Versão:** 0.1 — **PROPOSTA TÉCNICA NÃO HOMOLOGADA**  
**Data:** 29/11/2026  
**Casos de Uso:** UC-CIV-001 (primário), UC-CIV-002 e UC-CIV-003 (interfaces)  
**Responsabilidade arquitetural:** A107-EOB — estrutura de base e verificação ontológica; A108-BDN permanece proprietário de fundamentos normativos.  
**Implementação associada:** `plataforma/a107-modelos-lab/src/metamodelo-t7.js` (somente laboratório).  
**Baselines preservadas:** UC-CIV-001 v0.6, Q-01…Q-06 homologadas; UC-CIV-002 v0.4; UC-CIV-003 v0.4; Ontologia CIVITAS v20 como referência conceitual; decisões MT-BR-001…005 aprovadas em separado.

## 1. Propósito

Estabelecer uma estrutura computacional **nativa, comum e independente de país** para descrever modelos tipológicos de organizações estatais, inclusive suas correspondentes exigências normativas abstratas. A plataforma recebe modelos elaborados fora dela (UC-001 Q-01), verifica a conformidade antes de disponibilizar (Q-02), preserva identidade e versão (Q-03) e distingue tipologia de instância concreta e de fundamentos jurídicos (Q-04/Q-05).

**Limite semântico:** a Ontologia de Referência organiza conceitos, propriedades e relações; o Metamodelo estabelece as estruturas computacionais permitidas para modelos organizacionais; EOT/ENT são modelos nacionais elaborados externamente; e as instâncias/ENI representam concretizações acompanhadas dos fundamentos pertinentes. **A Ontologia não é uma EOT**, nem uma tripla semântica autoriza uma organização real.

## 2. Modelo lógico nativo candidato

| Elemento | Propriedades essenciais | Restrições |
|---|---|---|
| **MetamodeloOrganizacional** | identificador; versão; regras declarativas suportadas; contrato de conformidade | Nativo à CIVITAS, estável e comum aos países; **não** contém tipos nacionais |
| **PacoteImportacao** | formato, ambiente, referências a metamodelo, EOT, ENT | EOT e ENT sempre em conjunto, vínculo exato de versão, dados de teste segregados |
| **ModeloTipologicoEOT** | modelo_id; versao; ontologia_versao; tipo_raiz; coleção de tipos/relações/restrições | Nenhuma instância concreta dentro do modelo |
| **TipoOrganizacional** | tipo_id; conceito_ref; exige_fundamentacao | Referência ao conceito verificável na versão da Ontologia; classificação institucional ainda deve ser decidida no MT-BR |
| **RelacaoTipologica** | relacao_id; tipo_origem; tipo_destino; predicado; exige_fundamentacao | Referências internas resolúveis; a compatibilidade ontológica é condição **necessária, não suficiente** |
| **RestricaoTipologica** | restricao_id; tipo_de_regra; alvo; referência rastreável | Regras declarativas, tipadas e sem execução de código externo |
| **ModeloTipologicoENT** | modelo_id; versao; eot_id; eot_versao; ontologia_versao; exigencias[] | ENT abstrata, sem norma concreta, importada juntamente com EOT |
| **ExigenciaNormativaTipologica** | exigencia_id; alvo tipo/relação; categoria de documento/fundamento | Pode haver múltiplas exigências para o mesmo alvo; não corresponde à ENI |
| **RelatorioConformidade** | modelo_id; versão; metamodelo/ontologia de referência; diagnósticos; hash e estado | Resultado associado à versão e recuperável; *implementação atual apenas em memória/retorno* |
| **VinculoInstanciaModelo** | instancia_id; modelo_id; versao_modelo; tipo_id | Futuro serviço próprio; impede substituição/desativação da versão usada |

**O formato proposto para laboratório (`CIVITAS-MO-T7-LAB-1`) NÃO é o formato de importação oficial aprovado.**

## 3. Ciclo de vida e contratos candidatos

```text
PREPARADO_EXTERNAMENTE
        |
        v
    IMPORTADO ----> EM_VERIFICACAO ----> REJEITADO / PENDENTE_CORRECAO
                              |
                              v
                        VALIDADO
                              |
                    autorização real pendente
                              |
                              v
                        DISPONIVEL
                              |
                 nenhuma instância vinculada
                              |
                              v
                         DESATIVADO
```

A importação e administração real são atribuições do **Administrador da Plataforma** (UC-001 Q-06; UC-002 Q-05). Não há mecanismo de C103-IEA implementado neste incremento. A mudança `VALIDADO → DISPONIVEL` **não é permitida em produção pela presença de uma flag**.

### Operações candidatas

1. `ImportarPacoteTipologico`: registrar conteúdo original e versão, hash, proveniência e ambiente. **Ainda não implementado para produção.**
2. `VerificarConformidadeMetamodelo`: diagnosticar tipos, relações, restrições, identidades, integridade referencial e exigências abstratas.
3. `VerificarCorrespondenciaOntologica`: solicitar à porta versionada da Ontologia a análise semântica; no T7 usa apenas o validador T6 de correspondência factual a conceitos/triplas.
4. `RegistrarResultadoDeVerificacao`: persistir relatório por modelo, versão e referência de metamodelo; **ainda não implementado**.
5. `DisponibilizarModeloTipologico`: somente modelo conforme, mediante autorização real competente; **ainda não implementado**.
6. `RegistrarVinculoInstancia`: vincular instância ao modelo/versão/tipo, preservando histórico; **ainda não implementado**.
7. `DesativarOuSubstituirModelo`: vedado se houver qualquer instância concreta vinculada à versão (UC-001 Q-03); permitir nova versão apenas após desativação de versão anterior vazia; **ainda não implementado**.

## 4. Verificações propostas

| Código de regra | Verificação | Fundamento |
|---|---|---|
| MO-01 | O pacote é de modelo tipológico, não de instâncias concretas | UC-001 REG-01/02 |
| MO-02 | EOT e ENT possuem identidade/versão e referência coerente | UC-001 REG-06; UC-002 REG-UC002-02/11 |
| MO-03 | Tipos e relações são identificáveis, únicos e fechados referencialmente | UC-001 Q-02 |
| MO-04 | Há tipo-raiz declarado no modelo e sua coerência semântica é verificável | UC-001 Q-05 / UC-003 Q-03 |
| MO-05 | Restrições declarativas apontam para elementos existentes e não contradizem o modelo | UC-001 Q-02 |
| MO-06 | Exigências normativas abstratas acompanham elementos/relações que exigem fundamentação | UC-002 Q-01/Q-02 |
| MO-07 | Compatibilidade com Ontologia de Referência requer verificação versionada independente | UC-003 REG-UC003-18…22 |
| MO-08 | Modelo em uso é imutável; desativação/substituição exige versão sem instâncias | UC-001 Q-03/Q-04 |
| MO-09 | O modelo não contém pessoas, clientes ou documentos normativos concretos como instâncias | UC-001 REG-02; UC-002 Q-01 |
| MO-10 | Diagnósticos e evidências de conformidade permanecem vinculados a modelo e versão | UC-001 Q-02 |

**Alcance do T7 executável:** MO-02, parte de MO-03/04/05/06 e porta parcial MO-07. MO-01, MO-08…10 e verificação **semântica substantiva** ainda dependem de especificação/implementação completa. O protótipo não tem persistência, autenticação, serviço de importação oficial ou aplicação offline.

## 5. Separação entre verificações

- **Estrutural (Metamodelo):** esquema dos objetos, IDs, versões, referências e exigências abstratas.
- **Semântica (Ontologia):** preservação das definições constitutivas e regras de integridade, relações e determinação progressiva; **não implementada integralmente no T7**.
- **Tipológica (MT-BR ou outro modelo):** regras específicas de um Estado, suas especializações e restrições; depende de documento próprio homologado. O MT-BR v0.1 encontrado contém proposta não homologada.
- **Normativa (ENT → ENI):** compatibilidade de exigências abstratas e, depois, pertinência e vigência dos fundamentos concretos pelo serviço competente; **não executada pelo T7**.
- **Institucional:** autoridade real, identidade, constituição e relações concretas em contexto legítimo; **não executada pelo T7**.

Não promover compatibilidade textual com a rede v20 a prova jurídica de existência, competência, autoridade ou validade.

## 6. Decisões ainda não tomadas pelo autor

1. **Gramática oficial do Metamodelo:** categorias de tipos, especialização, composição, relações associativas, cardinalidades, restrições contextuais e níveis de determinação institucional. O T7 implementa apenas estrutura mínima **candidata**.
2. **Expressividade das restrições:** `PROIBIR_RELACAO` e `EXIGIR_FUNDAMENTO` são exemplos de laboratório, não catálogo homologado; definir regras estruturais gerais e condições dependentes do contexto normativo.
3. **Identificação do modelo raiz:** convenção entre conceito ontológico `estado`, tipo tipológico nacional `Estado` e instância concreta; não presumir correspondência 1:1 universal sem referência modelada.
4. **Versionamento institucional:** contratos duráveis para modelo, resultado de verificação, instância, vinculação e substituição; preservação e histórico.
5. **Conformidade semântica:** verificação de definições, distinções e integridade, além de triplas da seção 5.
6. **Autoridade/publicação:** integração com identidade C103 e infraestrutura de segurança, sem permissões simuladas.
7. **Formato offline:** especificação do intercâmbio definitivo e do aplicativo externo, ainda pendentes em UC-001 Q-01.
8. **Catálogo de serviços:** atribuição definitiva de IDs antes da publicação de APIs, sem reservar `SRV-A107` por antecipação.

A decisão conceitual sobre o que deve ou não integrar o Metamodelo **continua reservada ao autor**; implementação de engenharia pode avançar no laboratório sem homologar novas categorias de domínio.

## 7. Critérios de aceite futuro

- Modelo independente de país e sem instâncias reais;
- Regras de conformidade **structural + semanticamente substantiva**, referenciadas à Ontologia aprovada;
- Importação conjunta e versionada EOT/ENT, com proveniência e relatório de verificação;
- Bloqueio de modelo inconsistente e de versão vinculada à instância;
- Restrição de administração ao Administrador legitimado, via C103/UC-007;
- Testes para formatos maliciosos, duplicidades, conflitos, concorrência e histórico;
- Distinção auditável de aceitação técnica, homologação tipológica e validade jurídica.

**Situação T7:** especificação e protótipo para avaliação; NÃO constituição, importação institucional, autorização Marco A nem conclusão UC-CIV-001/002/003.
