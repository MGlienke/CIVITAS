# CIVITAS — T9: candidato MT-BR v0.2 para testes de intercâmbio

**Situação: PROPOSTA NÃO HOMOLOGADA.** UC-CIV-001/002/003, laboratório A107-modelos. Não há importação oficial nem instanciação institucional real.

## Origem e rastreabilidade

O arquivo `referencias/mt_br_v0_2_candidato_t9.json` é um **derivado de trabalho**, elaborado a partir de `CIVITAS_MT_BR_Matriz_Relacoes_Restricoes_v0_1.xlsx` da Biblioteca, confrontado com `REV-T8-MT-BR-001` e com a rede ontológica v20 já extraída no T6. **A planilha original não foi alterada.** Nenhuma linha v0.1 foi homologada por este incremento.

O candidato mantém os **25 tipos/categorias (TBR-001…025), 18 relações (REL-001…018) e 20 restrições (RST-001…020)**, com as classificações técnicas R/A/D do T8. Cada item conserva sua identificação, redação e dados originais pertinentes. As duas propostas de correção de referências (Estado `CON-005`, Sistema Estruturante `CON-016`) e a normalização proposta de `REL-011` são campos adicionais; **não sobrescrevem** os originais.

## Duas operações distintas

1. `validarInventarioT9`: verifica **integridade e rastreabilidade do inventário de 63 itens**, sem validar juridicamente conteúdo, conformidade integral, pertinência normativa ou semântica dos itens pendentes.
2. `verificarProjecaoT9`: seleciona em lista **fechada** os seguintes **6 tipos** (`TBR-001`, `002`, `007`, `011`, `014`, `015`) e **6 relações** (`REL-001`, `003`, `006`, `007`, `008`, `009`), para demonstrar a integração do verificador estrutural T7 com a correspondência ontológica v20 do T6.

A projeção cria **exigências normativas abstratas meramente experimentais**, explicitamente assinaladas, para permitir verificar o mecanismo de correspondência EOT/ENT. Elas **não** derivam de uma ENT brasileira aprovada, nem significam que uma norma real tenha sido identificada. Todos os **19 tipos, 12 relações e 20 restrições restantes ficam fora da projeção experimental**, mas permanecem no inventário completo para revisão/homologação.

**O predicado `compõe-se de` da REL-011 original não foi silenciosamente modificado para `composta por`**; essa correção permanece apenas uma proposta e não integra a projeção.

## Restrições de segurança do laboratório

- `ambiente=SIMULADO` e status `PROPOSTA_NAO_HOMOLOGADA` obrigatórios.
- Nenhum elemento pendente D1–D5 é promovido a classe/tipo homologado ou instanciado.
- Não se altera a Ontologia v20, o Metamodelo candidato T7, o motor A107-EOB, A103, A108, C103-IEA, PostgreSQL ou Marco A.
- `VERIFICADO_SOMENTE_EM_LABORATORIO` significa **apenas conformidade da projeção restrita com os validadores candidatos T7/T6**, nunca a conformidade total do MT-BR.
- IDs originais com hífen são preservados no JSON; a projeção troca hífen por sublinhado apenas em seus **IDs internos T7**, sem reinterpretar tipos e relações.
- Mudanças conceituais do T8 exigem homologação específica do autor antes de criar o MT-BR oficial ou abrir a etapa de importação de modelos reais.

## Como verificar

```powershell
cd C:\CIVITAS\CIVITAS-repo
git switch main
git pull --ff-only origin main
cd .\plataforma\a107-modelos-lab
npm test
```

A execução testará T5, T6, T7 e T9 conjuntamente. Nenhum banco, serviço externo, chave de autenticação ou alteração local de schema é necessário.

## Dependências para uma futura importação institucional

- Decisões conceituais **D1–D5** do relatório T8; eventual homologação da matriz revisada.
- Especificação e homologação da gramática do Metamodelo nativo T7, inclusive operadores de especialização, composição, classificações, cardinalidades e restrições condicionais.
- ENT real, verificação de fundamentação pelo A108-BDN, proveniência dos modelos e aplicativo externo/offline definido no UC-001.
- Administrador legitimado, trilha de verificação durável e versão publicada somente após conformidade e autorização competentes.

**T9 é concluível somente como ensaio técnico de intercâmbio; não conclui nenhum dos UC-001/002/003.**
