# Banco de dados (proposta)

> O SQL está em [`banco/001-ecossistema-comercial.sql`](banco/001-ecossistema-comercial.sql). **Nunca foi executado
> no banco da API** (nem produção, nem desenvolvimento). Foi só validado num Postgres 16 local descartável, com as
> tabelas `"user"` e `supporter` simuladas: aplicado duas vezes seguidas, sem erro (todas as instruções usam
> `IF NOT EXISTS`). Só cria tabelas novas; nada altera ou apaga tabela existente.

Esquema `encontra_me`, no mesmo estilo das migrações da API em Node.js (`db/migrations/*.sql`).

| Tabela | Para quê | Observações de privacidade |
|---|---|---|
| `commercial_settings` | Ativação comercial (uma linha) | Começa desligada |
| `commercial_staff` | Papel de cada pessoa da equipe no painel | |
| `business_plan` | Recursos, limites e preço de cada plano | Preço pode ficar vazio ("a definir") |
| `company` | Cadastro da empresa, estado, plano, logotipo | CNPJ único |
| `company_member` | Quem da empresa acessa o portal e com que papel | |
| `company_document` | Documentos de verificação (só a chave do arquivo) | Arquivo em armazenamento privado |
| `campaign` | Anúncio, objetivo, segmentação, período e orçamento | Segmentação em `jsonb`, validada pela API antes de gravar |
| `campaign_media` | Imagens e vídeos (até 30 s) | |
| `campaign_poll_option` | Opções da enquete (até 4) | |
| `campaign_interaction` | Curtir, salvar e voto por conta | Nunca exposto à empresa individualmente |
| `company_follow` | Quem segue a empresa | Empresa vê só o total |
| `ad_event` | Eventos de métrica | Sem conta; chave anônima diária; retenção proposta de 90 dias |
| `ad_preferences` | Anúncios por interesses e interesses declarados | Desligado por padrão |
| `benefit` · `benefit_save` | Benefícios e quem salvou | |
| `commercial_report` | Denúncias e decisão da equipe | `reporter_key` é hash; quem denunciou não vai para a empresa |
| `partnership` | Parcerias, contrato, autorização de marca, contrapartidas | Pode ligar ao `supporter` já existente |
| `commercial_audit` | Histórico das decisões | |
| `charge` · `payment_webhook_event` | Cobranças e eventos do provedor (futuro) | Sem dado de cartão; idempotência |

## Antes de usar

1. A equipe da API revisa nomes, tipos e índices e gera a migração no projeto da API.
2. Aplica primeiro num banco de teste, com os testes de integração do módulo.
3. Define a retenção de `ad_event` (tarefa agendada que apaga eventos antigos e guarda só totais).
4. Só depois de aprovado pelos sócios e pelo jurídico vai para produção.
