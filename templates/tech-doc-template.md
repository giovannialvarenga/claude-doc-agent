---
project: ""
version: "0.1.0"
owner: ""
team: []
status: "active" # active | maintenance | deprecated | archived
last_updated: ""
stack_summary: "" # ex: "Node.js + PostgreSQL + AWS ECS"
environments: [] # ex: [dev, staging, prod]
repository: ""
---

# [Project Name] — Documentação Técnica

> Uma frase descrevendo o que este projeto faz e qual problema resolve.

---

## Como usar este documento

- Responda cada pergunta-guia em texto simples logo abaixo dela
- Remova as perguntas após responder, ou mantenha como comentários
- Atualize `last_updated` no frontmatter sempre que o documento mudar significativamente
- Este documento serve como contexto para Claude — mantenha-o factual, denso e atualizado

---

## 1. Overview

**Perguntas-guia:**
- O que é este projeto? Qual problema ele resolve e para quem?
- Quem são os stakeholders? (dono do negócio, tech lead, usuários finais)
- Quais são os requisitos não-funcionais? (disponibilidade, latência, conformidade)
- Quais são os SLAs de negócio? (uptime esperado, tempo de resposta aceitável)
- Quais são as restrições conhecidas? (budget, prazo, tamanho do time, integrações legadas)
- O que está explicitamente FORA do escopo?

---

## 2. Stack Tecnológica

**Perguntas-guia:**
- Quais linguagens são usadas e por que foram escolhidas?
- Quais são os principais frameworks e suas versões?
- Quais bibliotecas/SDKs de terceiros são críticos?
- Com quais serviços externos ou APIs este projeto se integra?
- Quais bancos de dados são usados? (tipo, versão, hospedagem)
- Quais sistemas de mensageria/fila são usados? (Kafka, RabbitMQ, SQS, etc.)
- Qual é a política de atualização de dependências? (Dependabot, Renovate, manual, freeze)
- Existem dependências deprecated ou congeladas? Por quê?

---

## 3. Arquitetura

**Perguntas-guia:**
- Qual padrão arquitetural é usado? (monolito, microserviços, serverless, event-driven, BFF, etc.)
- Quais são os principais componentes/módulos e suas responsabilidades?
- Como os componentes se comunicam? (REST, gRPC, eventos, banco compartilhado, etc.)
- Quais são os caminhos críticos do sistema? (fluxos que não podem falhar)
- Quais foram as principais decisões arquiteturais e seus trade-offs?
- Existem dívidas arquiteturais conhecidas? Qual o plano para endereçá-las?

### Diagrama de Arquitetura

```mermaid
graph TD
    A[Componente A] --> B[Componente B]
    B --> C[(Banco de Dados)]
```

### ADRs — Architecture Decision Records

| # | Decisão | Alternativas Consideradas | Status | Data |
|---|---------|--------------------------|--------|------|
| ADR-001 | | | accepted | |
| ADR-002 | | | deprecated | |

---

## 4. Modelo de Dados

**Perguntas-guia:**
- Quais são as entidades principais e seus relacionamentos?
- Onde está o schema do banco documentado? (link para arquivo de schema ou migrations)
- Qual é a estratégia de migrations? (como mudanças de schema são deployadas?)
- Existe política de retenção ou arquivamento de dados?
- Como é tratado o versionamento de dados?
- Existem preocupações de multi-tenancy?
- Quais dados são considerados PII (informação pessoalmente identificável)?

---

## 5. API / Contratos de Interface

**Perguntas-guia:**
- Este projeto expõe uma API? (REST, GraphQL, gRPC, WebSocket, eventos)
- Onde está o contrato da API documentado? (link para OpenAPI spec, schema registry, etc.)
- Qual é a estratégia de versionamento da API? (path versioning, header, etc.)
- Qual método de autenticação a API usa? (JWT, OAuth2, API keys, mTLS)
- Existe rate limiting? Quais são os limites por tier/cliente?
- Qual é a política para breaking changes? (deprecation notice, sunset headers, etc.)
- Quais eventos este sistema publica/consome? (nome dos tópicos, schemas, contratos)
- Existe um SLA de tempo de resposta da API?

---

## 6. Segurança

**Perguntas-guia:**
- Qual mecanismo de autenticação é usado? (JWT, OAuth2, API keys, sessions, SSO)
- Qual é o modelo de autorização? (RBAC, ABAC, ACL — quem pode fazer o quê)
- Como secrets são gerenciados em cada ambiente? (Vault, AWS Secrets Manager, env vars, etc.)
- Quais controles de acesso existem por ambiente? (quem pode fazer deploy em prod?)
- Quais riscos OWASP Top 10 se aplicam a este projeto e como são mitigados?
- Existe scanning de vulnerabilidades em dependências no pipeline? (Snyk, Trivy, Dependabot)
- Existe SAST/DAST no CI? Quais ferramentas?
- Quais dados são classificados como sensíveis? Como são protegidos em repouso e em trânsito?
- Quais requisitos de compliance se aplicam? (LGPD, GDPR, SOC2, HIPAA, PCI-DSS)
- Quando foi a última revisão de segurança? Quais foram os achados e o status de remediação?

---

## 7. Testes

**Perguntas-guia:**
- Qual é a estratégia de testes? (pirâmide: unit, integration, e2e, contract, performance)
- Qual é a cobertura mínima exigida? Como é enforced no CI?
- Qual tooling é usado para cada tipo de teste?
- Onde os testes rodam? (apenas local, CI, ambiente dedicado)
- Como são gerenciados os dados de teste? (fixtures, factories, dumps anonimizados)
- Existem testes de performance/carga? Quais são os benchmarks?
- Como testes flaky são tratados? (quarantine, retry policy)
- Qual é o processo de teste em staging vs. produção?

---

## 8. Infraestrutura

**Perguntas-guia:**
- Qual(is) cloud provider(s) são usados?
- Quais serviços/recursos são usados? (compute, storage, networking, CDN, etc.)
- Como a infra é provisionada? (Terraform, Pulumi, CDK, manual, etc.) Onde fica o código de IaC?
- Qual é a topologia de rede? (VPCs, subnets, peering, firewall rules, ingress)
- Como variáveis de ambiente são gerenciadas por ambiente?
- Como secrets são injetados em runtime?
- Quais são as dependências externas? (serviços de terceiros, SaaS)
- Quais são os limites de recursos e políticas de autoscaling?
- Qual é a estrutura de custos? (estimativa mensal por ambiente)

### Diagrama de Infraestrutura

```mermaid
graph TD
    Internet --> LB[Load Balancer]
    LB --> App[Application]
    App --> DB[(Database)]
    App --> Cache[(Cache)]
```

---

## 9. Deploy

**Perguntas-guia:**
- Quais são os ambientes e seus propósitos? (dev, staging, prod — o que cada um serve)
- Qual é o pipeline de CI/CD? (ferramenta, trigger, stages)
- Qual é a estratégia de deploy? (blue-green, canary, rolling update, recreate)
- Qual é o processo de release? (quem aprova, quais gates existem, checklist pré-deploy)
- Como um deploy é revertido? Qual é o procedimento de rollback passo a passo?
- Feature flags são usados? Como são gerenciados?
- Qual é a frequência média de deploy? Qual é a meta?
- Qual é o downtime máximo aceitável por deploy?

### Pipeline de CI/CD

| Stage | Trigger | Ações | Gate |
|-------|---------|-------|------|
| Build | PR aberto | lint, test, build | todos os checks passam |
| Staging | merge na main | deploy em staging | aprovação manual |
| Production | tag de release | deploy em prod | aprovação manual |

---

## 10. Observabilidade & Performance

**Perguntas-guia:**
- Qual framework de logging é usado? Qual é o formato dos logs? Onde são armazenados?
- Quais métricas são coletadas? Qual tooling? (Prometheus, Datadog, CloudWatch, Grafana, etc.)
- Quais são os dashboards e onde estão?
- Quais alertas existem? Quais são os thresholds e o roteamento?
- Quais são os SLOs definidos? (disponibilidade, latência p50/p95/p99, error rate)
- Qual é a rotação de on-call? Como alertas são escalados?
- Qual é a estratégia de tracing? (distributed tracing, correlation IDs, sampling rate)
- Quais são os benchmarks de performance? (carga esperada, tempos de resposta)
- Qual é a estratégia de cache? (o que é cacheado, TTL, invalidação)

### SLOs

| Métrica | Target | Período de medição |
|---------|--------|--------------------|
| Availability | % | 30 dias |
| Latência p95 | ms | 7 dias |
| Error rate | % | 24h |

---

## 11. Disaster Recovery

**Perguntas-guia:**
- Qual é o RTO (Recovery Time Objective)? (tempo máximo para recuperação)
- Qual é o RPO (Recovery Point Objective)? (máximo de dados que podem ser perdidos)
- Qual é a estratégia de backup? (frequência, retenção, localização, último teste realizado)
- Existe mecanismo de failover? (active-active, active-passive)
- Existe ambiente de DR? Onde fica?
- Qual é a frequência de drill de DR?
- Qual é o procedimento de recuperação de dados?
- O que acontece se a região primária de cloud cair?

---

## 12. Fluxo de Trabalho

**Perguntas-guia:**
- Qual é a estratégia de branching? (trunk-based, gitflow, GitHub flow, etc.)
- Qual é a convenção de mensagens de commit? (Conventional Commits, etc.)
- Qual é o processo de code review? (aprovações necessárias, quem revisa, SLA de revisão)
- Como as tarefas são rastreadas? (Jira, Linear, GitHub Issues, etc.)
- Qual é a definição de pronto (Definition of Done)?
- Como um novo desenvolvedor configura o ambiente local? (passo a passo abaixo)
- Quais ferramentas e versões são necessárias para desenvolvimento local?
- Qual é a política de atualização deste documento?

### Onboarding — Setup do Ambiente Local

```bash
# 1. Clone o repositório
git clone <repo-url>
cd <project>

# 2. Instale dependências
# ...

# 3. Configure variáveis de ambiente
cp .env.example .env
# edite .env com valores locais

# 4. Suba dependências locais (se houver)
# docker compose up -d

# 5. Rode os testes para verificar o setup
# ...

# 6. Suba a aplicação
# ...
```

---

## 13. Runbook de Incidentes

**Perguntas-guia:**
- Qual é a classificação de severidade de incidentes? (critérios para P0/P1/P2/P3)
- Qual é o procedimento de primeira resposta para cada nível?
- Quem são os contatos de escalação? (primário, secundário, gerência)
- Quais são os modos de falha mais comuns e suas correções?
- Qual é o processo de post-mortem? (template, SLA para conclusão, responsável)
- Onde são armazenados post-mortems anteriores?

### Classificação de Severidade

| Nível | Critério | Tempo de resposta | Escalação |
|-------|----------|-------------------|-----------|
| P0 | Sistema fora do ar, impacto total nos usuários | 15 min | Imediata |
| P1 | Funcionalidade crítica degradada | 30 min | 1h sem resolução |
| P2 | Funcionalidade não-crítica afetada | 4h | 8h sem resolução |
| P3 | Problema menor, workaround disponível | Próxima sprint | — |

### Playbooks

#### [Nome do Problema / Sintoma]
**Sintoma:** Descrição do que o usuário/sistema observa.

**Diagnóstico:**
1. Verifique ...
2. Consulte o dashboard em ...
3. Execute ...

**Resolução:**
1. ...
2. ...

**Escalação:** Se não resolvido em X minutos, contate [nome] via [canal].

---

## Glossário

| Termo | Definição |
|-------|-----------|
| | |

---

*Última atualização: `{{last_updated}}` | Owner: `{{owner}}` | Versão: `{{version}}`*
