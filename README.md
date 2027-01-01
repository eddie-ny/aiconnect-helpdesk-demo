# IT Help Desk assistant, built with AI Connect

A static help desk page where visitors describe an IT problem and get the steps from the help desk's own articles. The chat is [AI Connect](https://github.com/tensorpass/aiconnect)'s `<aiconnect-chat>` Web Component, and each answer runs on the visitor's own AI account (ChatGPT, Claude, Gemini or OpenRouter through AI Wallet), so the help desk pays nothing per answer and holds no provider key.

**Live page:** https://YOUR-USERNAME.github.io/aiconnect-helpdesk-demo/

## Why I built it

I work in IT support and identity and access management. Most tickets I handle are the same handful: forgotten passwords, lockouts from an old password saved on a phone, MFA after a phone change, Wi-Fi and VPN. A first-line assistant that answers from the help desk's own articles, and never asks for a password, takes those off the queue. AI Connect makes that possible on a plain static page with no AI bill.

## How it works

- `index.html` loads the AI Connect Web Components from jsDelivr and draws an inline chat.
- `kb.js` holds the articles and gives the chat two read-only tools through the element's `tools` property: `search_articles` and `get_article`. No MCP server or backend is needed, so the page runs on GitHub Pages.
- The system prompt keeps the model on the articles, has it say so when no article fits, and forbids asking for passwords or MFA codes.
- `kb.test.mjs` checks the search with Node's test runner: `node --test kb.test.mjs`.

The articles are general sample guidance, not any organisation's real procedures.

## Run it

Serve the folder with any static server, for example `npx serve .`, and open the page. To chat, use AI Wallet in Chrome, Edge, Brave, Opera or Firefox, or sign in to OpenRouter from the chat. With a TensorPass site key for your domain added as `data-site-key` on the script tag, visitors can also try free answers with no install.

## What I learned / feedback for AI Connect

<!-- Write here, in your own words, what was smooth and what was confusing while you set it up. -->
