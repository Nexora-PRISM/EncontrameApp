# Demonstração

Só dados fictícios, marcados com o selo **DEMONSTRAÇÃO** e nomes terminados em "(DEMONSTRAÇÃO)". Nada se conecta ao
banco de produção, nada é cobrado e nada é enviado a terceiros.

## Como abrir

```bash
git checkout evolucao-comercial
npm install
EXPO_PUBLIC_USE_MOCKS=true npx expo start   # todas as chaves de evolução ficam ligadas em desenvolvimento
```

A checagem automática do GitHub também gera um build web de demonstração, tira prints das telas e roda um teste de
fumaça a cada envio para a branch (`.github/workflows/checagem.yml`).

## Roteiro sugerido (ecossistema comercial)

1. **Menu › Empresas e benefícios**: stories (tocar num círculo), publicação, carrossel (passar para o lado), enquete
   (votar), curtir, salvar, "…" › "Por que estou vendo este anúncio?".
2. **Benefícios**: filtro por tipo, "Ver regras", denunciar como golpe (o benefício some até a análise).
3. **Ícone de menu em Empresas › Configurações e atividades**: salvos, curtidas, anúncios por interesses.
4. **Para empresas › Portal da empresa**: cadastrar com um CNPJ válido de teste (ex.: `11.222.333/0001-81`) e um
   logotipo, salvar e enviar para verificação.
5. **Painel da equipe › Comercial**: escrever a justificativa e aprovar a empresa; ver a denúncia; desligar e ligar a
   ativação comercial (o feed fica vazio e volta).
6. **Portal › Nova campanha**: as 10 etapas; tente um texto com "desaparecido" (bloqueado) ou "grátis" (vai para
   conferência); enviar para análise.
7. **Painel da equipe › Comercial › Campanhas**: aprovar. A campanha fica "Agendada" até a data de início.

Os dados da demonstração ficam na memória e voltam ao início quando o app é fechado.

## Outras demonstrações já existentes

Vision, Central de Inteligência, trajeto compartilhado e link de acompanhamento, Nossos apoiadores, ficha e chegada
segura: ver os documentos de cada um em `docs/evolucao/`.
