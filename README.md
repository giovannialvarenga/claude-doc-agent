# claude-doc-agent

Claude Code plugin that fills technical documentation templates through structured interviews and repository analysis.

Never assumes — every piece of information is confirmed by the team before being documented.

---

## What it does

Runs a 5-phase process to generate a complete `tech-doc.md` for any project:

1. **Business Interview** — collects context the code can't reveal (SLAs, compliance, stakeholders, constraints)
2. **Repository Analysis** — reads stack, CI/CD, IaC, configs, and existing docs systematically
3. **Architectural Questions** — asks about findings using an `Achado / Contexto / Pergunta` protocol — never assumes intent
4. **Context Verification** — presents a full summary section-by-section before generating
5. **Document Generation** — fills the template with confirmed information; marks gaps as `<!-- PENDENTE: reason -->`

---

## Installation

### Via plugin (recommended)

```bash
claude plugin install github.com/giovannialvarenga/claude-doc-agent
```

After installing, `/doc-agent` is available in any project.

### Manual

```bash
# Clone the repository
git clone https://github.com/giovannialvarenga/claude-doc-agent

# Copy the command
cp claude-doc-agent/commands/doc-agent.md ~/.claude/commands/

# Copy the template (optional — doc-agent will find it automatically if installed via plugin)
cp claude-doc-agent/templates/tech-doc-template.md ~/.claude/
```

---

## Usage

```bash
/doc-agent                          # use current directory
/doc-agent --repo <github-url>      # analyze a remote repository
/doc-agent --output <path>          # custom output path for the generated document
/doc-agent --resume                 # resume an incomplete session
```

---

## Output

- **`docs/tech-doc.md`** — filled documentation template
- **`docs/tech-doc-session.md`** *(optional)* — session log with all findings and answers, useful for auditing or resuming

---

## Template

The included [`tech-doc-template.md`](templates/tech-doc-template.md) covers 13 sections:

| # | Section |
|---|---------|
| 1 | Overview |
| 2 | Tech Stack |
| 3 | Architecture |
| 4 | Data Model |
| 5 | API / Interface Contracts |
| 6 | Security |
| 7 | Testing |
| 8 | Infrastructure |
| 9 | Deploy |
| 10 | Observability & Performance |
| 11 | Disaster Recovery |
| 12 | Workflow |
| 13 | Incident Runbook |

---

## License

MIT
