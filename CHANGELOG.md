## 1.3.0

- As telas de pagamento usam a cor e o logo do marketplace do estabelecimento; sem cor configurada, usam cinza.
- O repasse de taxa usa as taxas do plano do estabelecimento.
- Novo erro `CONFIGURATION_UNAVAILABLE`: a configuração do estabelecimento não carregou e nenhum pagamento foi iniciado.
- Novo erro `FEE_UNAVAILABLE`: não há taxa para a quantidade de parcelas com repasse e nenhum pagamento foi iniciado.
- A API de `openTapToPay` não muda.
- Atualiza o AAR release para `1.3.0`.

## 1.2.0

- `openTapToPay` aceita o parâmetro opcional `sellerId` (Release).
- Chamadas sem `sellerId` continuam usando o seller do token.
- Atualiza o AAR release para `1.2.0`.

## 1.1.0

- `openTapToPay` aceita os parâmetros opcionais `valorEmCentavos`, `tipoPagamento`, `parcelas` e `repassarTaxa`.
- O valor é informado em centavos. Chamadas somente com `token` e `url` continuam funcionando.
- Atualiza o AAR release para `1.1.0`.

## 1.0.2

- Migra a coordenada Maven do AAR release de `site.platech` para `site.platech.sdk` (novo repositório central de distribuição).
- Atualiza o AAR release para `1.0.2`.

## 1.0.1

- Reduz o wrapper público à chamada `openTapToPay`.
- Move validações e interpretação do comprovante para o AAR nativo ofuscado.
- Remove o botão e o modelo de comprovante do pacote; a interface pertence ao
  aplicativo integrador.

## 1.0.0

- `openTapToPay` passa a retornar o comprovante aprovado como JSON.
- Adiciona o modelo `TapToPayReceipt`.
- Adiciona `onSuccess` e `onError` ao `TapToPayButton`.
- Padroniza cancelamentos como `FLOW_CANCELLED` e comprovantes inválidos como
  `INVALID_RECEIPT`.
