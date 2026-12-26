# Sahil Mutneja's website

Plain HTML and CSS, no build step. Open index.html to see it.

- config.js: Web3Forms key (contact form) and your social links
- style.css: colours and type, all at the top. Fonts are in fonts/ (open licences included)
- index.html: home page text
- blog/: one HTML file per post

## Add a blog post
1. Copy blog/why-i-am-writing.html to a new name, e.g. blog/my-post.html. Change the title, description, date and text.
2. In blog/index.html, copy the list item under the "New post" comment, paste it on top and edit it.
3. Optionally add it to "From the blog" in index.html.
4. Push the change to GitHub and Cloudflare publishes it.

## After your domain is live
In index.html and the blog pages, find YOUR-DOMAIN, put your domain in, and remove the comment marks around that line. Shared links will then show share.png.

## Update your reading list
In index.html, find "To add a book" and copy the line under it. Use "Reading now", "On my radar" or "Finished" as the status.
