// Canonical category metadata used by the docs generators.
//
// keep in sync with src/icons/* directories. `prefix` is the root export prefix
// (an empty prefix means the root re-exports bare names).

export const groups = [
  {
    title: "Music Notation",
    id: "music-notation",
    description: "Score symbols for notes, rhythm, expression, and performance marks.",
  },
  {
    title: "Music App",
    id: "music-app",
    description: "Instruments and transport controls for players, editors, and practice tools.",
  },
  {
    title: "Interface",
    id: "interface",
    description: "General-purpose icons for actions, navigation, files, media, and products.",
  },
];

export const categories = [
  { directory: "notes", title: "Notes", group: "music-notation", prefix: "note" },
  { directory: "rests", title: "Rests", group: "music-notation", prefix: "rest" },
  { directory: "clefs", title: "Clefs", group: "music-notation", prefix: "clef" },
  { directory: "accidentals", title: "Accidentals", group: "music-notation", prefix: "accidental" },
  {
    directory: "time-signatures",
    title: "Time Signatures",
    group: "music-notation",
    prefix: "time",
  },
  { directory: "dynamics", title: "Dynamics", group: "music-notation", prefix: "dynamic" },
  {
    directory: "articulations",
    title: "Articulations",
    group: "music-notation",
    prefix: "articulation",
  },
  { directory: "ornaments", title: "Ornaments", group: "music-notation", prefix: "ornament" },
  { directory: "repeats", title: "Repeats", group: "music-notation", prefix: "repeat" },
  { directory: "barlines", title: "Barlines", group: "music-notation", prefix: "barline" },
  { directory: "beams", title: "Beams", group: "music-notation", prefix: "beam" },
  { directory: "ties", title: "Ties", group: "music-notation", prefix: "tie" },
  { directory: "slurs", title: "Slurs", group: "music-notation", prefix: "slur" },
  { directory: "pedals", title: "Pedals", group: "music-notation", prefix: "pedal" },
  { directory: "bows", title: "Bows", group: "music-notation", prefix: "bow" },
  { directory: "misc", title: "Misc", group: "music-notation", prefix: "misc" },
  {
    directory: "notation-extended",
    title: "Notation Extended",
    group: "music-notation",
    prefix: "notation",
  },
  { directory: "instruments", title: "Instruments", group: "music-app", prefix: "instrument" },
  { directory: "player", title: "Player", group: "music-app", prefix: "player" },
  { directory: "arrows", title: "Arrows", group: "interface", prefix: "" },
  { directory: "navigation", title: "Navigation", group: "interface", prefix: "navigation" },
  { directory: "actions", title: "Actions", group: "interface", prefix: "action" },
  { directory: "files", title: "Files", group: "interface", prefix: "file" },
  {
    directory: "communication",
    title: "Communication",
    group: "interface",
    prefix: "communication",
  },
  { directory: "ui", title: "UI", group: "interface", prefix: "" },
  { directory: "shapes", title: "Shapes", group: "interface", prefix: "shape" },
  { directory: "media", title: "Media", group: "interface", prefix: "media" },
  { directory: "data", title: "Data", group: "interface", prefix: "data" },
  { directory: "time", title: "Time", group: "interface", prefix: "time" },
  { directory: "weather", title: "Weather", group: "interface", prefix: "weather" },
  { directory: "maps", title: "Maps", group: "interface", prefix: "map" },
  { directory: "social", title: "Social", group: "interface", prefix: "social" },
  { directory: "dev", title: "Dev", group: "interface", prefix: "dev" },
  { directory: "commerce", title: "Commerce", group: "interface", prefix: "commerce" },
  { directory: "editor", title: "Editor", group: "interface", prefix: "editor" },
  { directory: "security", title: "Security", group: "interface", prefix: "security" },
  { directory: "devices", title: "Devices", group: "interface", prefix: "device" },
  { directory: "layout", title: "Layout", group: "interface", prefix: "layout" },
  { directory: "transport", title: "Transport", group: "interface", prefix: "transport" },
  { directory: "health", title: "Health", group: "interface", prefix: "health" },
  { directory: "nature", title: "Nature", group: "interface", prefix: "nature" },
  { directory: "gaming", title: "Gaming", group: "interface", prefix: "gaming" },
  { directory: "math", title: "Math", group: "interface", prefix: "math" },
  { directory: "status", title: "Status", group: "interface", prefix: "status" },
];
