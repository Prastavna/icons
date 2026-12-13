import { describe, expect, test } from "vite-plus/test";
import {
  briefcase,
  briefcase2,
  businessplan,
  chartBar,
  chartLine,
  chartPie,
  chartDonut,
  chartArea,
  chartArrows,
  chartFunnel,
  chartHistogram,
  chartRadar,
  chartBubble,
  report,
  reportAnalytics,
  reportMoney,
  presentation,
  presentationAnalytics,
  usersGroup,
  targetArrow,
  trendingUp,
  trendingDown,
  wallet,
  receipt,
  invoice,
  signature,
  contract,
  idBadge,
  briefcaseFilled,
  briefcase2Filled,
  businessplanFilled,
  chartBarFilled,
  chartLineFilled,
  chartPieFilled,
  chartDonutFilled,
  chartAreaFilled,
  chartArrowsFilled,
  chartFunnelFilled,
  chartHistogramFilled,
  chartRadarFilled,
  chartBubbleFilled,
  reportFilled,
  reportAnalyticsFilled,
  reportMoneyFilled,
  presentationFilled,
  presentationAnalyticsFilled,
  usersGroupFilled,
  targetArrowFilled,
  trendingUpFilled,
  trendingDownFilled,
  walletFilled,
  receiptFilled,
  invoiceFilled,
  signatureFilled,
  contractFilled,
  idBadgeFilled,
} from "../../src/icons/business/index.ts";

const outlineIcons = [
  { icon: briefcase, name: "business-briefcase" },
  { icon: briefcase2, name: "business-briefcase2" },
  { icon: businessplan, name: "business-businessplan" },
  { icon: chartBar, name: "business-chart-bar" },
  { icon: chartLine, name: "business-chart-line" },
  { icon: chartPie, name: "business-chart-pie" },
  { icon: chartDonut, name: "business-chart-donut" },
  { icon: chartArea, name: "business-chart-area" },
  { icon: chartArrows, name: "business-chart-arrows" },
  { icon: chartFunnel, name: "business-chart-funnel" },
  { icon: chartHistogram, name: "business-chart-histogram" },
  { icon: chartRadar, name: "business-chart-radar" },
  { icon: chartBubble, name: "business-chart-bubble" },
  { icon: report, name: "business-report" },
  { icon: reportAnalytics, name: "business-report-analytics" },
  { icon: reportMoney, name: "business-report-money" },
  { icon: presentation, name: "business-presentation" },
  { icon: presentationAnalytics, name: "business-presentation-analytics" },
  { icon: usersGroup, name: "business-users-group" },
  { icon: targetArrow, name: "business-target-arrow" },
  { icon: trendingUp, name: "business-trending-up" },
  { icon: trendingDown, name: "business-trending-down" },
  { icon: wallet, name: "business-wallet" },
  { icon: receipt, name: "business-receipt" },
  { icon: invoice, name: "business-invoice" },
  { icon: signature, name: "business-signature" },
  { icon: contract, name: "business-contract" },
  { icon: idBadge, name: "business-id-badge" },
];

const filledIcons = [
  { icon: briefcaseFilled, name: "business-briefcase-filled" },
  { icon: briefcase2Filled, name: "business-briefcase2-filled" },
  { icon: businessplanFilled, name: "business-businessplan-filled" },
  { icon: chartBarFilled, name: "business-chart-bar-filled" },
  { icon: chartLineFilled, name: "business-chart-line-filled" },
  { icon: chartPieFilled, name: "business-chart-pie-filled" },
  { icon: chartDonutFilled, name: "business-chart-donut-filled" },
  { icon: chartAreaFilled, name: "business-chart-area-filled" },
  { icon: chartArrowsFilled, name: "business-chart-arrows-filled" },
  { icon: chartFunnelFilled, name: "business-chart-funnel-filled" },
  { icon: chartHistogramFilled, name: "business-chart-histogram-filled" },
  { icon: chartRadarFilled, name: "business-chart-radar-filled" },
  { icon: chartBubbleFilled, name: "business-chart-bubble-filled" },
  { icon: reportFilled, name: "business-report-filled" },
  { icon: reportAnalyticsFilled, name: "business-report-analytics-filled" },
  { icon: reportMoneyFilled, name: "business-report-money-filled" },
  { icon: presentationFilled, name: "business-presentation-filled" },
  { icon: presentationAnalyticsFilled, name: "business-presentation-analytics-filled" },
  { icon: usersGroupFilled, name: "business-users-group-filled" },
  { icon: targetArrowFilled, name: "business-target-arrow-filled" },
  { icon: trendingUpFilled, name: "business-trending-up-filled" },
  { icon: trendingDownFilled, name: "business-trending-down-filled" },
  { icon: walletFilled, name: "business-wallet-filled" },
  { icon: receiptFilled, name: "business-receipt-filled" },
  { icon: invoiceFilled, name: "business-invoice-filled" },
  { icon: signatureFilled, name: "business-signature-filled" },
  { icon: contractFilled, name: "business-contract-filled" },
  { icon: idBadgeFilled, name: "business-id-badge-filled" },
];

describe("business icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("business");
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

describe("business icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("business");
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
