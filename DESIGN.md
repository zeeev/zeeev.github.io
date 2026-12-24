# Design guide

The design and writing choices behind this site, and why they were made. Read it
before changing anything, and update it when a choice changes.

This file is public along with the rest of the repository, so keep private
details out of it.

## The short version

- Dark, quiet and mostly text, with one accent color and one moving element.
- Reads like a short bio on the home page and like a resume only on the Resume page.
- Plain HTML and CSS. No build step, no frameworks, nothing loaded from other sites.

## Color

Colors are set once, at the top of `style.css`. Use the variables, not raw values.

| Variable | Value | Used for |
| --- | --- | --- |
| `--bg` | `#10171c` | Page background, a cool blue-black |
| `--panel` | `#1a242b` | Button hover |
| `--text` | `#eceff0` | Main text |
| `--muted` | `#a9b5bb` | Dates, descriptions, inactive menu items |
| `--line` | `#2b373e` | Dividers |
| `--link` | `#f2b866` | Amber accent: links, section headings, buttons, icons, current menu item |

**Why amber:** the first accent was a soft green (`#8fcabb`), which looked dull on
the dark background. Amber is warm against a cool background, so it stands out.
Sky blue, coral and a brighter mint were also considered.

- Keep to one accent color.
- The accent is also set as `BACKBONE` in `helix.js`. Change both together.
- Printed pages use a darker amber (`#8a5a00`) so it reads on white paper. It is set in
  the print section of `style.css`.
- The colored rungs in the DNA strand are separate: green pairs with coral, blue with
  violet. Keep all four clearly different from the accent.

## Type and layout

- Headings use a serif (Charter, with fallbacks). Body text uses the system sans-serif.
- Home is a single centered column with no side menu, to keep it open and calm.
- Other pages have a side menu on wide screens, which becomes a top bar on narrow ones.
- Papers, Talks, Code and the Resume share one list style: a date or label on the
  left, details on the right.
- The top of the Resume is a two-by-two grid: Leadership, Technical, Agentic
  techniques, Collaboration. Keep three short bullets in each, one line each on a
  computer.

## Home page links

Two rows, each on one line on a computer. They wrap on phones.

1. **This site:** Papers, Talks, Code, Resume, Scribblings
2. **Elsewhere:** Google Scholar, GitHub, LinkedIn

**Why two rows:** Home used to have no links to Papers, Talks or Code, and a single
row was too wide. The split also shows which links leave the site.

- Every button has a small icon and a visible name. Icons alone would make people guess.
- Icons are inline SVG, take the button's text color, and have `aria-hidden="true"`.

## DNA animation

`helix.js` draws a strand on the home page that drifts down and dissolves into 0s
and 1s: biology turning into data. The settings are at the top of the file.
Keep it true to real DNA, because geneticists notice: right-handed, 10.5 base pairs
per turn (`PER_TURN`), spacing tied to the strand's width (`RISE`), one wide and one
narrow groove (`GROOVE`), and the front edge drawn over the back one.
Each base dissolves into its own two bits (A 00, C 01, G 10, T 11), so partners are
exact opposites. The edges fade out as dots because they carry no sequence.

- It stays behind the text and is much fainter on narrow screens.
- It holds still for people who ask their device for less motion. Keep that.
- It appears on the home page only.

## Writing

**Voice:** first person, warm, plain and brief. A little humor is welcome.

- **A bio, not a resume.** Versions that piled up credentials read worse. Keep degrees,
  counts and job duties on the other pages.
- **Work back from today.** Start with what is new and end where it began.
- **Share credit.** "Part of a team", not wording that sounds like owning the company
  or doing it alone. Name mentors and link to their pages.
- **Speak only for yourself.** "I can't say much yet", not "we".
- **Balance.** PacBio is one chapter, not the whole story.
- **End on purpose.** The bio closes on turning new technologies into ways to answer
  hard questions, not on a general statement.
- **On the Resume, keep bullets short.** Cut the second half of a line if the first
  half says it.
- **On the Code page,** say what each tool does, explain the science in plain words,
  then give a fact such as the download count.

## Papers

- Newest first, by publication date.
- Link to the published version. Replace a preprint once the paper is out, and check
  the year, title and author order, which can change.
- Put **Kronenberg, Z.N.** in bold and the journal in italics.
- Shorten long author lists with "et al.", but not when it would hide a last-author spot.

## Keep off the site

- Phone numbers, personal email addresses and home addresses.
- Any detail about the current role beyond what the site already says.

## Making changes

- `content.md` holds the text of every page except Scribblings. Change it and the
  matching HTML page together. `.gitignore` keeps it out of the repository.
- The home page's search description repeats the intro line. Change both together.
- Check Home, plus any page you changed, at computer and phone sizes.
- The Scribblings page lives in `blog/`. Its instructions are in a comment in
  `blog/index.html`.
- Nothing goes live without Zev's say-so.

## Still open

- Download counts on the Code page are from December 2026 and will go out of date.
