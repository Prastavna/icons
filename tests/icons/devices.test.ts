import { describe, expect, test } from "vite-plus/test";
import {
  mobile,
  desktop,
  laptop,
  tablet,
  smartwatch,
  imac,
  keyboard,
  mouse,
  printer,
  router,
  usb,
  bluetooth,
  battery,
  batteryLow,
  batteryMedium,
  batteryHigh,
  batteryFull,
  batteryCharging,
  plug,
  power,
  cast,
  cpu,
  server,
  sdCard,
  simCard,
  floppyDisk,
  airpods,
  remote,
  speakerphone,
  chargingStation,
  mobileFilled,
  desktopFilled,
  laptopFilled,
  tabletFilled,
  smartwatchFilled,
  imacFilled,
  keyboardFilled,
  mouseFilled,
  printerFilled,
  routerFilled,
  usbFilled,
  bluetoothFilled,
  batteryFilled,
  batteryLowFilled,
  batteryMediumFilled,
  batteryHighFilled,
  batteryFullFilled,
  batteryChargingFilled,
  plugFilled,
  powerFilled,
  castFilled,
  cpuFilled,
  serverFilled,
  sdCardFilled,
  simCardFilled,
  floppyDiskFilled,
  airpodsFilled,
  remoteFilled,
  speakerphoneFilled,
  chargingStationFilled,
} from "../../src/icons/devices/index.ts";

const outlineIcons = [
  { icon: mobile, name: "device-mobile" },
  { icon: desktop, name: "device-desktop" },
  { icon: laptop, name: "device-laptop" },
  { icon: tablet, name: "device-tablet" },
  { icon: smartwatch, name: "device-smartwatch" },
  { icon: imac, name: "device-imac" },
  { icon: keyboard, name: "device-keyboard" },
  { icon: mouse, name: "device-mouse" },
  { icon: printer, name: "device-printer" },
  { icon: router, name: "device-router" },
  { icon: usb, name: "device-usb" },
  { icon: bluetooth, name: "device-bluetooth" },
  { icon: battery, name: "device-battery" },
  { icon: batteryLow, name: "device-battery-low" },
  { icon: batteryMedium, name: "device-battery-medium" },
  { icon: batteryHigh, name: "device-battery-high" },
  { icon: batteryFull, name: "device-battery-full" },
  { icon: batteryCharging, name: "device-battery-charging" },
  { icon: plug, name: "device-plug" },
  { icon: power, name: "device-power" },
  { icon: cast, name: "device-cast" },
  { icon: cpu, name: "device-cpu" },
  { icon: server, name: "device-server" },
  { icon: sdCard, name: "device-sd-card" },
  { icon: simCard, name: "device-sim-card" },
  { icon: floppyDisk, name: "device-floppy-disk" },
  { icon: airpods, name: "device-airpods" },
  { icon: remote, name: "device-remote" },
  { icon: speakerphone, name: "device-speakerphone" },
  { icon: chargingStation, name: "device-charging-station" },
];

const filledIcons = [
  { icon: mobileFilled, name: "device-mobile-filled" },
  { icon: desktopFilled, name: "device-desktop-filled" },
  { icon: laptopFilled, name: "device-laptop-filled" },
  { icon: tabletFilled, name: "device-tablet-filled" },
  { icon: smartwatchFilled, name: "device-smartwatch-filled" },
  { icon: imacFilled, name: "device-imac-filled" },
  { icon: keyboardFilled, name: "device-keyboard-filled" },
  { icon: mouseFilled, name: "device-mouse-filled" },
  { icon: printerFilled, name: "device-printer-filled" },
  { icon: routerFilled, name: "device-router-filled" },
  { icon: usbFilled, name: "device-usb-filled" },
  { icon: bluetoothFilled, name: "device-bluetooth-filled" },
  { icon: batteryFilled, name: "device-battery-filled" },
  { icon: batteryLowFilled, name: "device-battery-low-filled" },
  { icon: batteryMediumFilled, name: "device-battery-medium-filled" },
  { icon: batteryHighFilled, name: "device-battery-high-filled" },
  { icon: batteryFullFilled, name: "device-battery-full-filled" },
  { icon: batteryChargingFilled, name: "device-battery-charging-filled" },
  { icon: plugFilled, name: "device-plug-filled" },
  { icon: powerFilled, name: "device-power-filled" },
  { icon: castFilled, name: "device-cast-filled" },
  { icon: cpuFilled, name: "device-cpu-filled" },
  { icon: serverFilled, name: "device-server-filled" },
  { icon: sdCardFilled, name: "device-sd-card-filled" },
  { icon: simCardFilled, name: "device-sim-card-filled" },
  { icon: floppyDiskFilled, name: "device-floppy-disk-filled" },
  { icon: airpodsFilled, name: "device-airpods-filled" },
  { icon: remoteFilled, name: "device-remote-filled" },
  { icon: speakerphoneFilled, name: "device-speakerphone-filled" },
  { icon: chargingStationFilled, name: "device-charging-station-filled" },
];

describe("device icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("device");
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

describe("device icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("device");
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
