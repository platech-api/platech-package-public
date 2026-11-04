"use strict";

import { NativeModules, Platform } from 'react-native';
import { montarParametrosPagamento } from "./parametrosPagamento.js";
const nativeModule = NativeModules.PlatechTapToPay;
export async function openTapToPay(parametros) {
  const pagamento = montarParametrosPagamento(parametros);
  if (!nativeModule) {
    throw new Error(`O módulo nativo PlatechTapToPay não está disponível em ${Platform.OS}. ` + 'Este pacote suporta somente Android e exige uma nova compilação nativa.');
  }
  return nativeModule.openTapToPay({
    token: parametros.token,
    ...(parametros.url != null ? {
      url: parametros.url
    } : {}),
    ...pagamento
  });
}
export const PlatechTapToPay = {
  openTapToPay
};
export default PlatechTapToPay;
//# sourceMappingURL=index.js.map