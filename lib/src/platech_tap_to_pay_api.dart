import 'package:flutter/services.dart';

abstract final class PlatechTapToPay {
  static const MethodChannel _channel = MethodChannel('site.platech/taptopay');

  /// Com valor e método (e parcelas no crédito) o nativo inicia automaticamente;
  /// dados ausentes são solicitados ao operador. O valor é em centavos.
  static Future<String> openTapToPay({
    required String token,
    String? url,
    String? sellerId,
    int? valorEmCentavos,
    String? tipoPagamento,
    int? parcelas,
    bool? repassarTaxa,
  }) async {
    final identificadorSeller = sellerId?.trim();
    final parametrosPagamento = _montarParametrosPagamento(
      valorEmCentavos: valorEmCentavos,
      tipoPagamento: tipoPagamento,
      parcelas: parcelas,
      repassarTaxa: repassarTaxa,
    );
    final receiptJson = await _channel.invokeMethod<String>(
      'openTapToPay',
      <String, Object?>{
        'token': token,
        if (url != null) 'url': url,
        if (identificadorSeller != null &&
            identificadorSeller.isNotEmpty &&
            identificadorSeller.toLowerCase() != 'null')
          'sellerId': identificadorSeller,
        ...parametrosPagamento,
      },
    );
    if (receiptJson == null) {
      throw PlatformException(
        code: 'INVALID_RECEIPT',
        message: 'O TapToPay não retornou um comprovante válido.',
      );
    }
    return receiptJson;
  }

  static Map<String, Object?> _montarParametrosPagamento({
    int? valorEmCentavos,
    String? tipoPagamento,
    int? parcelas,
    bool? repassarTaxa,
  }) {
    final tipoNormalizado = tipoPagamento?.trim().toLowerCase();
    if ((valorEmCentavos != null &&
            (valorEmCentavos <= 0 || valorEmCentavos > 9223372036854775807)) ||
        (tipoPagamento != null &&
            !const ['credito', 'debito', 'pix'].contains(tipoNormalizado)) ||
        (parcelas != null &&
            (tipoNormalizado == null ||
                parcelas < 1 ||
                parcelas > 12 ||
                (tipoNormalizado != 'credito' && parcelas != 1))) ||
        (tipoNormalizado == 'credito' &&
            parcelas != null &&
            parcelas > 1 &&
            valorEmCentavos != null &&
            valorEmCentavos < parcelas * 500) ||
        (repassarTaxa == true &&
            (tipoNormalizado == 'debito' || tipoNormalizado == 'pix'))) {
      throw PlatformException(
        code: 'INVALID_PAYMENT_PARAMETERS',
        message: 'Informe valor positivo e opções de pagamento válidas. '
            'Parcelas exigem método explícito; crédito aceita até 12 parcelas '
            'com mínimo de R\$ 5,00 por parcela quando parcelado. '
            'Débito e Pix aceitam uma parcela e não permitem repasse de taxa.',
      );
    }
    return <String, Object?>{
      if (valorEmCentavos != null) 'valorEmCentavos': valorEmCentavos,
      if (tipoNormalizado != null) 'tipoPagamento': tipoNormalizado,
      if (parcelas != null) 'parcelas': parcelas,
      if (repassarTaxa != null) 'repassarTaxa': repassarTaxa,
    };
  }
}
