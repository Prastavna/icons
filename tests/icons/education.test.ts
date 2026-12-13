import { describe, expect, test } from "vite-plus/test";
import {
  school,
  book,
  bookOpen,
  books,
  notebook,
  pencil,
  backpack,
  certificate,
  chalkboard,
  presentation,
  atom,
  flask,
  testPipe,
  microscope,
  library,
  bank,
  abc,
  language,
  writing,
  brain,
  bulb,
  bookmark,
  schoolFilled,
  bookFilled,
  bookOpenFilled,
  booksFilled,
  notebookFilled,
  pencilFilled,
  backpackFilled,
  certificateFilled,
  chalkboardFilled,
  presentationFilled,
  atomFilled,
  flaskFilled,
  testPipeFilled,
  microscopeFilled,
  libraryFilled,
  bankFilled,
  abcFilled,
  languageFilled,
  writingFilled,
  brainFilled,
  bulbFilled,
  bookmarkFilled,
} from "../../src/icons/education/index.ts";

const outlineIcons = [
  { icon: school, name: "education-school" },
  { icon: book, name: "education-book" },
  { icon: bookOpen, name: "education-book-open" },
  { icon: books, name: "education-books" },
  { icon: notebook, name: "education-notebook" },
  { icon: pencil, name: "education-pencil" },
  { icon: backpack, name: "education-backpack" },
  { icon: certificate, name: "education-certificate" },
  { icon: chalkboard, name: "education-chalkboard" },
  { icon: presentation, name: "education-presentation" },
  { icon: atom, name: "education-atom" },
  { icon: flask, name: "education-flask" },
  { icon: testPipe, name: "education-test-pipe" },
  { icon: microscope, name: "education-microscope" },
  { icon: library, name: "education-library" },
  { icon: bank, name: "education-bank" },
  { icon: abc, name: "education-abc" },
  { icon: language, name: "education-language" },
  { icon: writing, name: "education-writing" },
  { icon: brain, name: "education-brain" },
  { icon: bulb, name: "education-bulb" },
  { icon: bookmark, name: "education-bookmark" },
];

const filledIcons = [
  { icon: schoolFilled, name: "education-school-filled" },
  { icon: bookFilled, name: "education-book-filled" },
  { icon: bookOpenFilled, name: "education-book-open-filled" },
  { icon: booksFilled, name: "education-books-filled" },
  { icon: notebookFilled, name: "education-notebook-filled" },
  { icon: pencilFilled, name: "education-pencil-filled" },
  { icon: backpackFilled, name: "education-backpack-filled" },
  { icon: certificateFilled, name: "education-certificate-filled" },
  { icon: chalkboardFilled, name: "education-chalkboard-filled" },
  { icon: presentationFilled, name: "education-presentation-filled" },
  { icon: atomFilled, name: "education-atom-filled" },
  { icon: flaskFilled, name: "education-flask-filled" },
  { icon: testPipeFilled, name: "education-test-pipe-filled" },
  { icon: microscopeFilled, name: "education-microscope-filled" },
  { icon: libraryFilled, name: "education-library-filled" },
  { icon: bankFilled, name: "education-bank-filled" },
  { icon: abcFilled, name: "education-abc-filled" },
  { icon: languageFilled, name: "education-language-filled" },
  { icon: writingFilled, name: "education-writing-filled" },
  { icon: brainFilled, name: "education-brain-filled" },
  { icon: bulbFilled, name: "education-bulb-filled" },
  { icon: bookmarkFilled, name: "education-bookmark-filled" },
];

describe("education icons — outline", () => {
  test.each(outlineIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("education");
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

describe("education icons — filled", () => {
  test.each(filledIcons)("$name has correct metadata", ({ icon, name }) => {
    expect(icon.iconName).toBe(name);
    expect(icon.category).toBe("education");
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
