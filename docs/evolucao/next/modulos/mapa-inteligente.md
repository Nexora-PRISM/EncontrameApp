# Mapa inteligente

**Situação:** base publicada; o resto é proposto. **Carregamento:** mapa leve no Início; camadas só quando a pessoa pede.

| Campo | Conteúdo |
|---|---|
| Objetivo | Ver alertas e avistamentos autorizados com clareza, sem virar rastreamento |
| Já existe | Mapa Google (celular e web), filtros por idade, satélite (`hybrid`), minha localização, avisos de segurança, cartão do pin, teia de busca (evolução) |
| Propostas | 1) Camada **terreno** (`mapType="terrain"` no celular, `terrain` no web) no mesmo botão do satélite. 2) **Agrupamento** de marcadores próximos por grade, calculado em `lib/` (sem biblioteca nova), com o número de casos no grupo. 3) **Filtro por situação** (Procurando, Alerta, Encontrado). 4) **Regiões mobilizadas**: contorno da região com contagem agregada (nunca pessoas). 5) **3D** só no computador, sob demanda, depois de medir custo e peso |
| Arquitetura | `components/brand-map*.tsx` ganha só parâmetros opcionais (camada e grupos); a regra de agrupamento fica em `lib/map-cluster.ts`, testada. Camadas pesadas carregam por `import()` só ao tocar |
| Dependências | Nenhuma nova para terreno, agrupamento e filtro. 3D exigiria Map Tiles API do Google (web) |
| Integrações | Google Maps Platform (já usado) |
| Modelo de dados | Nenhum novo; regiões mobilizadas usam o agregado da rede de busca (evolução) |
| API | `GET /MissingPerson` já traz o necessário; regiões: `GET /SearchNetwork/regions` (proposta, só contagens) |
| Segurança | Sem localização exata de avistamento para o público; GPS só quando a pessoa toca em "minha localização" |
| Desempenho | Agrupamento reduz marcadores desenhados; terreno não aumenta o pacote; 3D fica fora do pacote inicial |
| Custo | Carregamentos do Maps JS no web e sessões de 3D são cobrados pelo Google conforme a tabela vigente (não calculado) |
| Ativação | Terreno, agrupamento e filtro: sem API nova. 3D: decisão de custo dos sócios |
| Testes | Regra de agrupamento (`node --test`), prints claro/escuro, teste de fumaça do Início |
| Riscos | Alterar o mapa publicado: fazer em branch, com prints antes e depois; 3D pesado em celulares básicos (por isso só no computador) |
| Plano | Etapa 1: terreno, agrupamento, filtro. Etapa 2: regiões mobilizadas. 3D só depois de medir |
