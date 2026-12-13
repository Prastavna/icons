import { defineConfig } from "vitepress";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrgPagesSite = repository?.endsWith(".github.io");
const base = process.env.GITHUB_ACTIONS
  ? isUserOrOrgPagesSite || !repository
    ? "/"
    : `/${repository}/`
  : "/";

export default defineConfig({
  title: "@prastavna/icons",
  description: "Framework-agnostic SVG music notation icons with outline and filled variants.",
  base,
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "Guide", link: "/guide/getting-started" },
      { text: "API", link: "/api" },
      { text: "Integrations", link: "/integrations" },
      { text: "Gallery", link: "/gallery" },
      { text: "Attribution", link: "/attribution" },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting Started", link: "/guide/getting-started" },
          { text: "Usage", link: "/guide/usage" },
        ],
      },
      {
        text: "Reference",
        items: [
          { text: "API", link: "/api" },
          { text: "Integrations", link: "/integrations" },
          { text: "Attribution", link: "/attribution" },
          {
            text: "Gallery",
            link: "/gallery",
            items: [
              {
                text: "Music Notation",
                link: "/gallery#music-notation",
                collapsed: true,
                items: [
                  { text: "Notes", link: "/gallery#notes" },
                  { text: "Rests", link: "/gallery#rests" },
                  { text: "Clefs", link: "/gallery#clefs" },
                  { text: "Accidentals", link: "/gallery#accidentals" },
                  { text: "Time Signatures", link: "/gallery#time-signatures" },
                  { text: "Dynamics", link: "/gallery#dynamics" },
                  { text: "Articulations", link: "/gallery#articulations" },
                  { text: "Ornaments", link: "/gallery#ornaments" },
                  { text: "Repeats", link: "/gallery#repeats" },
                  { text: "Barlines", link: "/gallery#barlines" },
                  { text: "Beams", link: "/gallery#beams" },
                  { text: "Ties", link: "/gallery#ties" },
                  { text: "Slurs", link: "/gallery#slurs" },
                  { text: "Pedals", link: "/gallery#pedals" },
                  { text: "Bows", link: "/gallery#bows" },
                  { text: "Misc", link: "/gallery#misc" },
                  { text: "Notation Extended", link: "/gallery#notation-extended" },
                  { text: "Percussion", link: "/gallery#percussion" },
                ],
              },
              {
                text: "Music App",
                link: "/gallery#music-app",
                collapsed: true,
                items: [
                  { text: "Instruments", link: "/gallery#instruments" },
                  { text: "Player", link: "/gallery#player" },
                ],
              },
              {
                text: "Interface",
                link: "/gallery#interface",
                collapsed: true,
                items: [
                  { text: "Arrows", link: "/gallery#arrows" },
                  { text: "Navigation", link: "/gallery#navigation" },
                  { text: "Actions", link: "/gallery#actions" },
                  { text: "Files", link: "/gallery#files" },
                  { text: "Communication", link: "/gallery#communication" },
                  { text: "UI", link: "/gallery#ui" },
                  { text: "Shapes", link: "/gallery#shapes" },
                  { text: "Media", link: "/gallery#media" },
                  { text: "Data", link: "/gallery#data" },
                  { text: "Time", link: "/gallery#time" },
                  { text: "Weather", link: "/gallery#weather" },
                  { text: "Maps", link: "/gallery#maps" },
                  { text: "Social", link: "/gallery#social" },
                  { text: "Dev", link: "/gallery#dev" },
                  { text: "Commerce", link: "/gallery#commerce" },
                  { text: "Editor", link: "/gallery#editor" },
                  { text: "Security", link: "/gallery#security" },
                  { text: "Devices", link: "/gallery#devices" },
                  { text: "Layout", link: "/gallery#layout" },
                  { text: "Transport", link: "/gallery#transport" },
                  { text: "Health", link: "/gallery#health" },
                  { text: "Nature", link: "/gallery#nature" },
                  { text: "Gaming", link: "/gallery#gaming" },
                  { text: "Math", link: "/gallery#math" },
                  { text: "Status", link: "/gallery#status" },
                  { text: "Users", link: "/gallery#users" },
                  { text: "Food", link: "/gallery#food" },
                  { text: "Education", link: "/gallery#education" },
                  { text: "Buildings", link: "/gallery#buildings" },
                  { text: "Currency", link: "/gallery#currency" },
                ],
              },
            ],
          },
        ],
      },
    ],
    search: {
      provider: "local",
    },
    outline: {
      level: [2, 3],
    },
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © Prastavna",
    },
  },
});
