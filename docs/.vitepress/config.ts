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
  description:
    "Framework-agnostic SVG icons for interfaces, commerce, places, and lifestyle, with an optional music notation set.",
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
          { text: "Animated Icons", link: "/gallery#animated" },
          {
            text: "Gallery",
            link: "/gallery",
            items: [
              {
                text: "Interface",
                link: "/gallery#interface",
                collapsed: true,
                items: [
                  { text: "Arrows", link: "/gallery#arrows" },
                  { text: "Navigation", link: "/gallery#navigation" },
                  { text: "Actions", link: "/gallery#actions" },
                  { text: "UI", link: "/gallery#ui" },
                  { text: "Layout", link: "/gallery#layout" },
                  { text: "Editor", link: "/gallery#editor" },
                  { text: "Files", link: "/gallery#files" },
                  { text: "Media", link: "/gallery#media" },
                  { text: "Data", link: "/gallery#data" },
                  { text: "Cloud", link: "/gallery#cloud" },
                  { text: "Time", link: "/gallery#time" },
                  { text: "Status", link: "/gallery#status" },
                  { text: "Social", link: "/gallery#social" },
                  { text: "Communication", link: "/gallery#communication" },
                  { text: "Security", link: "/gallery#security" },
                  { text: "Users", link: "/gallery#users" },
                  { text: "Devices", link: "/gallery#devices" },
                  { text: "Dev", link: "/gallery#dev" },
                  { text: "Math", link: "/gallery#math" },
                  { text: "Numbers", link: "/gallery#numbers" },
                  { text: "Letters", link: "/gallery#letters" },
                  { text: "Gestures", link: "/gallery#gestures" },
                  { text: "Shapes", link: "/gallery#shapes" },
                ],
              },
              {
                text: "Commerce and Work",
                link: "/gallery#commerce-and-work",
                collapsed: true,
                items: [
                  { text: "Commerce", link: "/gallery#commerce" },
                  { text: "Currency", link: "/gallery#currency" },
                  { text: "Business", link: "/gallery#business" },
                  { text: "Legal and Government", link: "/gallery#legal-and-government" },
                  { text: "Education", link: "/gallery#education" },
                ],
              },
              {
                text: "Places and Travel",
                link: "/gallery#places-and-travel",
                collapsed: true,
                items: [
                  { text: "Maps", link: "/gallery#maps" },
                  { text: "Buildings", link: "/gallery#buildings" },
                  { text: "Home", link: "/gallery#home" },
                  { text: "Transport", link: "/gallery#transport" },
                  { text: "Vehicles", link: "/gallery#vehicles" },
                  { text: "Weather", link: "/gallery#weather" },
                  { text: "Nature", link: "/gallery#nature" },
                  { text: "Food", link: "/gallery#food" },
                ],
              },
              {
                text: "Lifestyle",
                link: "/gallery#lifestyle",
                collapsed: true,
                items: [
                  { text: "Health", link: "/gallery#health" },
                  { text: "Design", link: "/gallery#design" },
                  { text: "Sports", link: "/gallery#sports" },
                  { text: "Science", link: "/gallery#science" },
                  { text: "Animals", link: "/gallery#animals" },
                  { text: "Mood", link: "/gallery#mood" },
                  { text: "Photography", link: "/gallery#photography" },
                  { text: "Astronomy", link: "/gallery#astronomy" },
                  { text: "Holidays", link: "/gallery#holidays" },
                  { text: "Electrical", link: "/gallery#electrical" },
                  { text: "Tools", link: "/gallery#tools" },
                  { text: "Gaming", link: "/gallery#gaming" },
                ],
              },
              {
                text: "Brands",
                link: "/gallery#brands",
                collapsed: true,
                items: [{ text: "Brands", link: "/gallery#brands" }],
              },
              {
                text: "Music",
                link: "/gallery#music",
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
                  { text: "Instruments", link: "/gallery#instruments" },
                  { text: "Player", link: "/gallery#player" },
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
