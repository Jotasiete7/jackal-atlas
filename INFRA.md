# Ficha de Infraestrutura — Jackal Atlas (`Jackal-Atlas`)

- **Papel no Ecossistema:** Mapa tático interativo 2D/3D, rotas, relevo e objetivos em tempo real
- **URL em Produção:** https://jackal-atlas.pages.dev (Cloudflare Pages)
- **Repositório GitHub:** https://github.com/Jotasiete7/jackal-atlas
- **Catálogo Mestre Local:** `D:\Projetos\CATALOGO_GERAL.md`

## Banco de Dados (Supabase)
- **Usa Supabase?** Sim (Banco dedicado em plano Pago/Pro — migrado em 17/10/2026 no commit `96aa612`)
- **Project ID (`SUPABASE_PROJECT_REF`):** `ndeepjongrkeldzrssis`
- **Endpoint API:** `https://ndeepjongrkeldzrssis.supabase.co`
- **Conta / Organização:** Conta Pro da Aliança *(credenciais diretas locais em `atlas.env` — ignorado pelo Git)*
- **Histórico Anterior:** Até 17/10/2026 usava o banco `Wurm Online Historical Archive` (`grkqxztxxelebdflhnlv`) da conta `jotasiete`.
- **Link Direto do Painel:** https://supabase.com/dashboard/project/ndeepjongrkeldzrssis

### Tabelas Usadas por este Projeto
- **Tabelas (`.from`):** `guilds`, `objectives`, `point_events`, `points`, `profiles`, `relief_commits`, `relief_state`, `routes`, `sketch_strokes`
