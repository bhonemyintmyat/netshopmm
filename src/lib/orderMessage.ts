import { formatPrice } from "./formatPrice";

export type PaymentMethod = "KPay" | "WavePay" | "Ask in chat";

export type OrderMessageInput = {
  productName: string;
  packageLabel?: string;
  priceKs?: number;
  deviceNote?: string;
  paymentMethod?: PaymentMethod;
};

/**
 * Build the ready-to-send Burmese order message.
 * Without a price/package it becomes an availability question instead of an order.
 */
export function buildOrderMessage({
  productName,
  packageLabel,
  priceKs,
  deviceNote,
  paymentMethod,
}: OrderMessageInput): string {
  const lines: string[] = ["မင်္ဂလာပါ NetShop MM ခင်ဗျာ။"];

  if (priceKs === undefined) {
    lines.push(`${productName} ရနိုင်ပြီလား သိချင်လို့ပါ။`);
    lines.push("ဈေးနှုန်းနဲ့ warranty လေး ပြောပြပေးပါဦး။");
    return lines.join("\n");
  }

  const packageText = packageLabel ? ` (${packageLabel})` : "";
  lines.push(`ကျွန်တော် ${productName}${packageText} ယူချင်ပါတယ်။`);
  lines.push(`ဈေးနှုန်း ${formatPrice(priceKs)} မှန်ပါသလား။`);

  const device = deviceNote?.trim();
  if (device) {
    lines.push(`Device က ${device} ပါ။`);
  }

  if (paymentMethod === "Ask in chat") {
    lines.push("Payment ကို chat မှာ ညှိချင်ပါတယ်။");
  } else if (paymentMethod) {
    lines.push(`Payment က ${paymentMethod} နဲ့ ချေပါမယ်။`);
  }

  lines.push("Warranty နဲ့ delivery အသေးစိတ်လည်း ပြောပြပေးပါဦး။");

  return lines.join("\n");
}
