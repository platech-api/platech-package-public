# Platech TapToPay Flutter Sandbox

Wrapper Flutter Android mínimo para abrir o fluxo nativo Platech TapToPay. O
pacote público encaminha `token`, a `url` opcional e, no fluxo automático, os
parâmetros de pagamento validados. Processamento do pagamento,
PIX, NFC, telas, validações nativas, autorização, credenciais e integração Zoop ficam
compilados e ofuscados no AAR Android distribuído pelo Maven da Platech.

## Instalação

```yaml
dependencies:
  platech_tap_to_pay:
    git:
      url: https://github.com/platech-api/platech-package-public.git
      ref: flutter-sandbox-v1.0.2
```

Configure o Maven fora do projeto:

```properties
# ~/.gradle/gradle.properties
platechMavenUser=USUARIO_GITHUB
platechMavenToken=PAT_COM_READ_PACKAGES
```

## Uso

```dart
await PlatechTapToPay.openTapToPay(token: token);
```

Para um backend whitelabel:

```dart
await PlatechTapToPay.openTapToPay(
  token: token,
  url: 'https://pagamentos.parceiro.com',
);
```

`token` é obrigatório. `url` é opcional; quando não informada, o AAR usa
`https://app.platech.site`. O parceiro não informa seller, marketplace nem
credenciais Zoop.

O nativo obtém esses dados por `GET /rest/taptopay/access` após validar o token
no backend e os mantém somente em memória. A operação resolve quando a Activity
Android fecha.

Esta versão usa exclusivamente Zoop sandbox `2.3.1` e Android mínimo 28. Não há
suporte para iOS nesta etapa.

O AAR nativo ofuscado é distribuído pelo repositório central da Platech usando a
coordenada `site.platech:platech-taptopay-flutter-sandbox:1.0.2`.


## Pagamentos manuais, parciais e automáticos

O método `openTapToPay` mantém `Future<void>` e recebe os opcionais
`int? valorEmCentavos`, `String? tipoPagamento`, `int? parcelas` e
`bool? repassarTaxa`. Token e URL mantêm o contrato existente.

| Dados recebidos | Comportamento |
|---|---|
| Nenhum dado de pagamento | Digitar valor e escolher método no Kotlin. |
| Somente valor | Valor bloqueado, teclado numérico oculto; escolher método e opções. |
| Método sem valor | Digitar valor; método recebido permanece fixo. |
| Valor e crédito, sem parcelas | Abrir seleção nativa de parcelas. |
| Valor e débito ou Pix | Iniciar automaticamente, com uma parcela. |
| Valor, crédito e parcelas | Iniciar automaticamente; repasse ausente significa false. |

Nos fluxos parciais, o operador confirma a cobrança após completar os dados.
Método e parcelas recebidos não podem ser alterados no Kotlin. O valor recebido
é a base imutável; o repasse autorizado pode aumentar o total, sem liberar a digitação.

- Tipos aceitos: `credito`, `debito` e `pix`, normalizados com trim e minúsculas.
- Valor inteiro positivo em centavos, compatível com Long do Android.
- Crédito aceita de 1 a 12 parcelas; parcelamento exige pelo menos 500 centavos
  da base por parcela. Parcelas sem método explícito são inválidas.
- Débito e Pix aceitam parcelas ausentes ou iguais a um.
- Repasse somente no crédito: `true` aplica as taxas da configuração nativa;
  `false` mantém a base. A ausência permite decidir na confirmação de um fluxo
  parcial; com dados completos, inicia automaticamente sem repasse.
- Repasse informado fica fixo no nativo. `true` com débito ou Pix é inválido;
  `false` é aceito sem efeito. Repasse sem método restringe a escolha a crédito.
- O total com repasse usa base / (1 - taxa), arredondado para cima em centavos,
  sempre a partir da base original. Taxa inválida ou total acima de Long não
  inicia a cobrança.
- Parâmetros inválidos retornam `INVALID_PAYMENT_PARAMETERS` no Dart e Kotlin.

```dart
// Manual.
await PlatechTapToPay.openTapToPay(token: token);

// Valor bloqueado; selecionar método e opções no Kotlin.
await PlatechTapToPay.openTapToPay(
  token: token, valorEmCentavos: valorInformadoEmCentavos,
);

// Crédito fixo; parcelas e repasse serão escolhidos no Kotlin.
await PlatechTapToPay.openTapToPay(
  token: token, valorEmCentavos: valorInformadoEmCentavos,
  tipoPagamento: 'credito',
);

// Automático no crédito, com repasse autorizado.
await PlatechTapToPay.openTapToPay(
  token: token, valorEmCentavos: valorInformadoEmCentavos,
  tipoPagamento: 'credito', parcelas: parcelasSelecionadas, repassarTaxa: true,
);

// Automático no débito ou Pix, sem informar parcelas.
await PlatechTapToPay.openTapToPay(
  token: token, valorEmCentavos: valorInformadoEmCentavos,
  tipoPagamento: 'debito',
);
```

Os aplicativos de exemplo só chamam o plugin pelo botão
**Iniciar tap to pay**. Tocar em Crédito, Débito ou Pix seleciona o método;
tocar novamente limpa a seleção. Parcelas e **Repassar taxa** aparecem apenas
no crédito; o switch inicia desligado. Ao sair do crédito, as opções são limpas.
Valor e parcelas podem ficar vazios para completar no nativo.

As telas de processamento, sucesso, erro e QR Code são preservadas. A tentativa
de cobrança é protegida no ViewModel durante recriações. Perda do processo após
o disparo encerra com `PAYMENT_INTERRUPTED`, sem repetir a cobrança.

**Disponibilidade:** a partir da versão `1.1.0`, que depende do AAR `1.1.0`.
