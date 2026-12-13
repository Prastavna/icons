import { describe, expect, test } from "vite-plus/test";
import {
  layout,
  layout2,
  dashboard,
  grid,
  list,
  kanban,
  sidebar,
  sidebarLeftCollapse,
  sidebarRightCollapse,
  columns,
  rows,
  navbar,
  bottombar,
  cards,
  board,
  columns1,
  columns2,
  columns3,
  stack,
  stack2,
  stack3,
  maximize,
  minimize,
  crop,
  resize,
  window,
  separator,
  distributeHorizontal,
  distributeVertical,
  pictureInPicture,
  boxAlignTop,
  boxAlignBottom,
  boxAlignLeft,
  boxAlignRight,
  borderAll,
  borderNone,
  layoutFilled,
  layout2Filled,
  dashboardFilled,
  gridFilled,
  listFilled,
  kanbanFilled,
  sidebarFilled,
  sidebarLeftCollapseFilled,
  sidebarRightCollapseFilled,
  columnsFilled,
  rowsFilled,
  navbarFilled,
  bottombarFilled,
  cardsFilled,
  boardFilled,
  columns1Filled,
  columns2Filled,
  columns3Filled,
  stackFilled,
  stack2Filled,
  stack3Filled,
  maximizeFilled,
  minimizeFilled,
  cropFilled,
  resizeFilled,
  windowFilled,
  separatorFilled,
  distributeHorizontalFilled,
  distributeVerticalFilled,
  pictureInPictureFilled,
  boxAlignTopFilled,
  boxAlignBottomFilled,
  boxAlignLeftFilled,
  boxAlignRightFilled,
  borderAllFilled,
  borderNoneFilled,
} from "../../src/icons/layout/index.ts";

const outlineIcons = [
  { icon: layout, name: "layout-layout" },
  { icon: layout2, name: "layout-layout2" },
  { icon: dashboard, name: "layout-dashboard" },
  { icon: grid, name: "layout-grid" },
  { icon: list, name: "layout-list" },
  { icon: kanban, name: "layout-kanban" },
  { icon: sidebar, name: "layout-sidebar" },
  { icon: sidebarLeftCollapse, name: "layout-sidebar-left-collapse" },
  { icon: sidebarRightCollapse, name: "layout-sidebar-right-collapse" },
  { icon: columns, name: "layout-columns" },
  { icon: rows, name: "layout-rows" },
  { icon: navbar, name: "layout-navbar" },
  { icon: bottombar, name: "layout-bottombar" },
  { icon: cards, name: "layout-cards" },
  { icon: board, name: "layout-board" },
  { icon: columns1, name: "layout-columns1" },
  { icon: columns2, name: "layout-columns2" },
  { icon: columns3, name: "layout-columns3" },
  { icon: stack, name: "layout-stack" },
  { icon: stack2, name: "layout-stack2" },
  { icon: stack3, name: "layout-stack3" },
  { icon: maximize, name: "layout-maximize" },
  { icon: minimize, name: "layout-minimize" },
  { icon: crop, name: "layout-crop" },
  { icon: resize, name: "layout-resize" },
  { icon: window, name: "layout-window" },
  { icon: separator, name: "layout-separator" },
  { icon: distributeHorizontal, name: "layout-distribute-horizontal" },
  { icon: distributeVertical, name: "layout-distribute-vertical" },
  { icon: pictureInPicture, name: "layout-picture-in-picture" },
  { icon: boxAlignTop, name: "layout-box-align-top" },
  { icon: boxAlignBottom, name: "layout-box-align-bottom" },
  { icon: boxAlignLeft, name: "layout-box-align-left" },
  { icon: boxAlignRight, name: "layout-box-align-right" },
  { icon: borderAll, name: "layout-border-all" },
  { icon: borderNone, name: "layout-border-none" },
];

const filledIcons = [
  { icon: layoutFilled, name: "layout-layout-filled" },
  { icon: layout2Filled, name: "layout-layout2-filled" },
  { icon: dashboardFilled, name: "layout-dashboard-filled" },
  { icon: gridFilled, name: "layout-grid-filled" },
  { icon: listFilled, name: "layout-list-filled" },
  { icon: kanbanFilled, name: "layout-kanban-filled" },
  { icon: sidebarFilled, name: "layout-sidebar-filled" },
  { icon: sidebarLeftCollapseFilled, name: "layout-sidebar-left-collapse-filled" },
  { icon: sidebarRightCollapseFilled, name: "layout-sidebar-right-collapse-filled" },
  { icon: columnsFilled, name: "layout-columns-filled" },
  { icon: rowsFilled, name: "layout-rows-filled" },
  { icon: navbarFilled, name: "layout-navbar-filled" },
  { icon: bottombarFilled, name: "layout-bottombar-filled" },
  { icon: cardsFilled, name: "layout-cards-filled" },
  { icon: boardFilled, name: "layout-board-filled" },
  { icon: columns1Filled, name: "layout-columns1-filled" },
  { icon: columns2Filled, name: "layout-columns2-filled" },
  { icon: columns3Filled, name: "layout-columns3-filled" },
  { icon: stackFilled, name: "layout-stack-filled" },
  { icon: stack2Filled, name: "layout-stack2-filled" },
  { icon: stack3Filled, name: "layout-stack3-filled" },
  { icon: maximizeFilled, name: "layout-maximize-filled" },
  { icon: minimizeFilled, name: "layout-minimize-filled" },
  { icon: cropFilled, name: "layout-crop-filled" },
  { icon: resizeFilled, name: "layout-resize-filled" },
  { icon: windowFilled, name: "layout-window-filled" },
  { icon: separatorFilled, name: "layout-separator-filled" },
  { icon: distributeHorizontalFilled, name: "layout-distribute-horizontal-filled" },
  { icon: distributeVerticalFilled, name: "layout-distribute-vertical-filled" },
  { icon: pictureInPictureFilled, name: "layout-picture-in-picture-filled" },
  { icon: boxAlignTopFilled, name: "layout-box-align-top-filled" },
  { icon: boxAlignBottomFilled, name: "layout-box-align-bottom-filled" },
  { icon: boxAlignLeftFilled, name: "layout-box-align-left-filled" },
  { icon: boxAlignRightFilled, name: "layout-box-align-right-filled" },
  { icon: borderAllFilled, name: "layout-border-all-filled" },
  { icon: borderNoneFilled, name: "layout-border-none-filled" },
];

describe("layout icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("layout");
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

describe("layout icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("layout");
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
