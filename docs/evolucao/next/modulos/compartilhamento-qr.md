# Compartilhamento inteligente e QR Code

**Situação:** cartaz e QR prontos em evolução; link curto proposto. **Carregamento:** sob demanda.

| Campo | Conteúdo |
|---|---|
| Já existe (evolução) | Cartaz vertical, quadrado e para impressão; QR Code que aponta para a página oficial e segue a situação do caso |
| Propostas | Link curto (`/c/<código>`) que redireciona para a página do caso; prévia para WhatsApp, Instagram e Facebook (Open Graph na página web); imagem leve por rede social |
| Regra | Caso encerrado: link, QR e prévia mostram a situação atual; nada de cópia desatualizada |
| Arquitetura | Gerado pelo servidor (código curto) e pelo web (prévia); o app só monta o texto |
| Modelo de dados | `short_link` (código, caso, criado, desativado) |
| API | `POST /MissingPerson/{id}/short-link`, `GET /c/{code}` (redireciona) |
| Segurança | Código aleatório, sem dados da pessoa; desativado quando o caso sai do ar |
| Desempenho | Imagens geradas sob demanda e em tamanho de rede social |
| Ativação | Endpoints e `EXPO_PUBLIC_WEB_URL` |
| Testes | Link de caso encerrado mostra a situação atual |
| Plano | Etapa 1 |
