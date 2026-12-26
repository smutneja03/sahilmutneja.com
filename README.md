# Sahil Mutneja's website

Plain HTML and CSS, no build step. Open index.html to see it.

- config.js: Web3Forms key (contact form) and your social links
- style.css: colours and type, all at the top. Fonts are in fonts/ (open licences included)
- index.html: home page text
- blog/: one HTML file per post

## Add a blog post
1. Make a new page in blog/, e.g. blog/my-post.html. The old post in git history (commit d64fb4e, blog/why-i-am-writing.html) has the right layout to copy.
2. In blog/index.html, follow the "First post" comment to list it.
3. In index.html, link it in the Writing section.
4. Push to master and Cloudflare publishes it.

## When the domain changes
In index.html and the blog pages, replace sahilmutneja.pages.dev in the og:image line with the new domain.

## Update your reading list
In index.html, find "To add a book" and copy the line under it. Use "Reading now", "On my radar" or "Finished" as the status.
