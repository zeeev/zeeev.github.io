# Personal site

Plain HTML and CSS, with no build step. Open `index.html` to preview.
See `DESIGN.md` for the design and writing choices.

## Fill in
- Yellow highlights are blanks. Replace the text and remove the `<mark>` tags.
- Replace every link that starts with `#TODO`.
- Resume: add `resume.pdf`, then uncomment the `RESUME` block in `resume.html`.
  Remove home address, phone number and birth date from the PDF first.
- Find what is left: `grep -rnE '<mark>|#TODO' --include='*.html' .`

## Scribblings (blog)
The home page and side menus already link to `blog/index.html`. To add a post, copy
`blog/post-template.html` to a new file in `blog/`, then list it in
`blog/index.html` by following the comment there.

## Publish
1. On GitHub, create a public repository named `<your-username>.github.io`.
2. Upload the contents of this folder, with `index.html` at the top level.
3. In Settings > Pages, deploy from the `main` branch, root folder.

Everything in the repository is public, including its history.
