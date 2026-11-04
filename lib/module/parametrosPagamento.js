"use strict";

export function montarParametrosPagamento(parametros) {
  const {
    valorEmCentavos,
    tipoPagamento,
    parcelas,
    repassarTaxa
  } = parametros;
  const tipoNormalizado = typeof tipoPagamento === 'string' ? tipoPagamento.trim().toLowerCase() : tipoPagamento;
  if (valorEmCentavos != null && (!Number.isSafeInteger(valorEmCentavos) || valorEmCentavos <= 0) || tipoPagamento != null && (typeof tipoPagamento !== 'string' || !['credito', 'debito', 'pix'].includes(tipoNormalizado)) || parcelas != null && (!Number.isInteger(parcelas) || tipoNormalizado == null || parcelas < 1 || parcelas > 12 || tipoNormalizado !== 'credito' && parcelas !== 1) || tipoNormalizado === 'credito' && parcelas != null && parcelas > 1 && valorEmCentavos != null && valorEmCentavos < parcelas * 500 || repassarTaxa != null && typeof repassarTaxa !== 'boolean' || repassarTaxa === true && (tipoNormalizado === 'debito' || tipoNormalizado === 'pix')) {
    throw Object.assign(new Error('Informe valor inteiro positivo e seguro em centavos e opções de pagamento válidas. ' + 'Crédito aceita de 1 a 12 parcelas, com mínimo de R$ 5,00 por parcela quando parcelado. ' + 'Parcelas exigem método explícito; débito e Pix não permitem repasse de taxa.'), {
      code: 'INVALID_PAYMENT_PARAMETERS'
    });
  }
  return {
    ...(valorEmCentavos != null ? {
      valorEmCentavos
    } : {}),
    ...(tipoNormalizado != null ? {
      tipoPagamento: tipoNormalizado
    } : {}),
    ...(parcelas != null ? {
      parcelas
    } : {}),
    ...(repassarTaxa != null ? {
      repassarTaxa
    } : {})
  };
}
//# sourceMappingURL=parametrosPagamento.js.map