# Sahil Mutneja's website

Plain HTML and CSS, no build step. Open index.html to see it.

- config.js: Web3Forms key for the contact form
- Social links are in each page (contact section and footer), and in the structured data at the top of index.html
- style.css: colours and type, all at the top. Fonts are in fonts/ (open licences included)
- index.html: home page text
- beyond/: the Beyond work page (world map, cafés, reading list). map.js runs the map's zoom
- blog/: one HTML file per post

## Add a blog post
1. Make a new page in blog/, e.g. blog/my-post.html. The old post in git history (commit d64fb4e, blog/why-i-am-writing.html) has the right layout to copy.
2. In blog/index.html, follow the "First post" comment to list it.
3. Add its address to sitemap.xml, with the date as lastmod.
4. Push to master and Cloudflare publishes it.

## If the domain ever changes
In index.html, beyond/index.html, the blog pages, robots.txt and sitemap.xml, replace sahilmutneja.com with the new domain.

## Search engines
Each page has a title, description, main address (canonical) and structured data in its head. When your job title or a profile link changes, update the structured data in index.html too.
The long-named .txt file is the IndexNow key, which lets Bing and others know about updates. Keep it.

## Update your reading list
In beyond/index.html, find "To add a book" and copy the line under it. Use "Reading now", "On my radar" or "Finished" as the status.
