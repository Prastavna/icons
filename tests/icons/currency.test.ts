import { describe, expect, test } from "vite-plus/test";
import {
  euro,
  pound,
  yen,
  rupee,
  ruble,
  won,
  bitcoin,
  ethereum,
  frank,
  naira,
  peso,
  shekel,
  cash,
  coins,
  moneybag,
  barcode,
  invoice,
  discount,
  deliveryTruck,
  euroFilled,
  poundFilled,
  yenFilled,
  rupeeFilled,
  rubleFilled,
  wonFilled,
  bitcoinFilled,
  ethereumFilled,
  frankFilled,
  nairaFilled,
  pesoFilled,
  shekelFilled,
  cashFilled,
  coinsFilled,
  moneybagFilled,
  barcodeFilled,
  invoiceFilled,
  discountFilled,
  deliveryTruckFilled,
} from "../../src/icons/currency/index.ts";

const outlineIcons = [
  { icon: euro, name: "currency-euro" },
  { icon: pound, name: "currency-pound" },
  { icon: yen, name: "currency-yen" },
  { icon: rupee, name: "currency-rupee" },
  { icon: ruble, name: "currency-ruble" },
  { icon: won, name: "currency-won" },
  { icon: bitcoin, name: "currency-bitcoin" },
  { icon: ethereum, name: "currency-ethereum" },
  { icon: frank, name: "currency-frank" },
  { icon: naira, name: "currency-naira" },
  { icon: peso, name: "currency-peso" },
  { icon: shekel, name: "currency-shekel" },
  { icon: cash, name: "currency-cash" },
  { icon: coins, name: "currency-coins" },
  { icon: moneybag, name: "currency-moneybag" },
  { icon: barcode, name: "currency-barcode" },
  { icon: invoice, name: "currency-invoice" },
  { icon: discount, name: "currency-discount" },
  { icon: deliveryTruck, name: "currency-delivery-truck" },
];

const filledIcons = [
  { icon: euroFilled, name: "currency-euro-filled" },
  { icon: poundFilled, name: "currency-pound-filled" },
  { icon: yenFilled, name: "currency-yen-filled" },
  { icon: rupeeFilled, name: "currency-rupee-filled" },
  { icon: rubleFilled, name: "currency-ruble-filled" },
  { icon: wonFilled, name: "currency-won-filled" },
  { icon: bitcoinFilled, name: "currency-bitcoin-filled" },
  { icon: ethereumFilled, name: "currency-ethereum-filled" },
  { icon: frankFilled, name: "currency-frank-filled" },
  { icon: nairaFilled, name: "currency-naira-filled" },
  { icon: pesoFilled, name: "currency-peso-filled" },
  { icon: shekelFilled, name: "currency-shekel-filled" },
  { icon: cashFilled, name: "currency-cash-filled" },
  { icon: coinsFilled, name: "currency-coins-filled" },
  { icon: moneybagFilled, name: "currency-moneybag-filled" },
  { icon: barcodeFilled, name: "currency-barcode-filled" },
  { icon: invoiceFilled, name: "currency-invoice-filled" },
  { icon: discountFilled, name: "currency-discount-filled" },
  { icon: deliveryTruckFilled, name: "currency-delivery-truck-filled" },
];

describe("currency icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("currency");
    expect(icon.variant).toBe("outline");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(outlineIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\/svg>$/);
    expect(svg).toContain('stroke="currentColor"');
    expect(svg).toContain('fill="none"');
  });
});

describe("currency icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("currency");
    expect(icon.variant).toBe("filled");
    expect(icon.viewBox).toBe("0 0 24 24");
  });

  test.each(filledIcons)("$name returns valid SVG", ({ icon }) => {
    const svg = icon();
    expect(svg).toMatch(/^<svg /);
    expect(svg).toMatch(/<\/svg>$/);
    expect(svg).toContain('fill="currentColor"');
    expect(svg).toContain('stroke="none"');
  });
});
