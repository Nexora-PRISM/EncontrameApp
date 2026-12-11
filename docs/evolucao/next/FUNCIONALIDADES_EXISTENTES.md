# Funcionalidades existentes × pedido do Encontra-me NEXT

O que já existe **não é recriado**. Esta tabela mostra, para cada item do pedido, o que há hoje e onde.

| Item do pedido | Publicado (`main`) | Pronto em evolução | O que falta |
|---|---|---|---|
| 5. Mapa inteligente | Mapa leve, filtros por idade, satélite, minha localização, avisos de segurança, cartão do pin, halo "Procurando" | Teia e rede de busca, sugestão de região, ponto no mapa no cadastro | Terreno, agrupamento de marcadores, filtro por situação do alerta, regiões mobilizadas, 3D sob demanda |
| 6. Assistente inteligente | Sofia (conversa de apoio, IA no servidor) | IA de apoio no Painel da equipe (sugestões com motivo, decisão humana, sem reconhecimento facial) | Assistente de orientação (criar alerta, avistamento, navegação, dúvidas) e adaptador de provedor no servidor |
| 7. Central de alertas | Notificações: casos perto, região, acompanhar caso, lembrete local; tudo desligado por padrão; textos sem nome nem foto | — | Histórico no app, região escolhida (além do GPS), categorias, frequência, sons, marca de urgente |
| 8. Central de avistamentos | Avistamento simples | Relato completo com número e status, "Meus relatos", análise pela equipe, proteção contra fraudes | Agrupar relatos parecidos e apontar possíveis duplicados para a equipe |
| 9. Painel da família | — | Linha do tempo do caso, Central de Apoio às Famílias (orientações) | Painel do responsável: situação, relatos recebidos (sem dados de quem enviou), protocolos, pedidos de correção e encerramento |
| 10. Compartilhamento e QR | "Divulgar este caso" (texto com link) | Cartaz vertical, quadrado e para impressão, QR Code que segue a situação do caso | Link curto e página pública com prévia para redes sociais |
| 11. Conexão limitada | Faixa "Sem conexão", sessão que não cai por rede ruim, prazo maior para a API acordar, rascunho local do cadastro | — | Cache persistente de dados públicos com "última atualização" e fila de relatos para envio posterior |
| 12. Segurança e identidade | JWT com renovação, biometria para abrir o app, exclusão de conta pelo suporte | Ficha de identificação guardada só no aparelho | Sessões ativas (hoje "Em breve"), dispositivos, encerramento remoto, histórico de acessos, passkeys |
| 13. Connect | Atalho "Pedir ajuda" na tela inicial do Android, links do site (Expo Router) | Exportação manual para autoridades (Central, demonstração) | Widget Android, relógio, APIs para instituições parceiras |
| 14. Transparência | — | Números internos no Painel da equipe; "Impacto social" com dados fictícios | Página pública com números agregados reais e estimativas identificadas |
| 15–20. Empresas, Parceiros, Impacto, Benefícios, Monetização, Painel administrativo | — | "Nossos apoiadores" (`evolucao-novidades`) e o ecossistema comercial completo (`evolucao-comercial`, esta etapa) | API, pagamentos, validação jurídica (ver `../comercial/`) |
| 21. Menu e experiência | Menu do Início em seções, Configurações em grupos, Sobre | "Configurações e atividades" da área comercial | Reagrupar Configurações em Minha conta, Uso do app, Recursos e serviços, Ajuda |
| 22. Experiência premium | Tema claro e escuro, redesenho premium, esqueleto de carregamento no Início, transições curtas, acessibilidade, três idiomas | — | Busca universal e central de atividades (propostas) |
| 23. LGPD | Regras de uso e resumo de privacidade, nunca prometer anonimato, dados pessoais fora da URL | Proteções da Central e do Vision, retenção proposta do trajeto | Documento único de bases legais e retenção por módulo (`LGPD.md`) |

Premium para pessoas e pets desaparecidos continuam **demanda futura** registrada no `CLAUDE.md`; não foram
recriados.
