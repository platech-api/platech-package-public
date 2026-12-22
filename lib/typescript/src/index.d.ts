import { type ParametrosPagamento } from './parametrosPagamento.js';
export type OpenTapToPayParams = ParametrosPagamento & {
    token: string;
    url?: string;
    sellerId?: string | null;
};
export type TapToPayReceipt = {
    transactionId: string | null;
    amountInCents: number;
    paymentType: 'CREDIT' | 'DEBIT' | 'PIX';
    installments: number;
    brand: string | null;
};
export declare function openTapToPay(parametros: OpenTapToPayParams): Promise<string>;
export declare const PlatechTapToPay: {
    openTapToPay: typeof openTapToPay;
};
export default PlatechTapToPay;
//# sourceMappingURL=index.d.ts.map