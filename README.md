# IT Help Desk assistant, built with AI Connect

A static help desk page where visitors describe an IT problem and get the steps from the help desk's own articles. The chat is [AI Connect](https://github.com/tensorpass/aiconnect)'s `<aiconnect-chat>` Web Component, and each answer runs on the visitor's own AI account (ChatGPT, Claude, Gemini or OpenRouter), so the help desk pays nothing per answer and holds no provider key.

**Live page:** https://eddie-ny.github.io/aiconnect-helpdesk-demo/

## Why I built it

I work in IT support and identity and access management. Most of the tickets I see are the same handful: forgotten passwords, accounts locked by an old password saved on a phone, MFA after a phone change, Wi-Fi and VPN. A first-line assistant that answers from the help desk's own articles, and never asks for a password, could take many of those off the queue. AI Connect makes that possible on a plain static page with no AI bill.

## How it works

- `index.html` loads the AI Connect Web Components from jsDelivr and draws an inline chat. The script tag carries a TensorPass site key, which lets visitors without AI Wallet try free answers when they are available.
- `kb.js` holds the articles and gives the chat two read-only tools through the element's `tools` property: `search_articles` and `get_article`. No MCP server or backend is needed, so the page runs on GitHub Pages.
- The chat's instructions keep the model on the articles, have it say so when no article fits, and forbid asking for a password or an MFA code.
- `kb.test.mjs` checks the search with Node's test runner: `node --test kb.test.mjs`.

The articles are general sample guidance, not any organisation's real procedures. The 30-minute lockout time, for example, is a placeholder: each organisation sets its own.

## What I learned

- **Testing on Android:** the chat sent me to the TensorPass app, which asked me to create a wallet password before I could connect ChatGPT. After that, asking "I am locked out of my account" searched the articles, read the lockout article and answered with its steps.
- **A locked-out user still needs an AI account:** someone locked out of their work account can still use the chat, because it runs on a separate AI account, but they need one. That is why I added the site key, so visitors can try free answers with no install and no sign in.
- **It does not reach the help desk:** the assistant cannot unlock accounts, and nothing it says reaches a technician. When the steps fail, the visitor has to contact the help desk themselves.

## What I would add next

- A handoff: when the steps fail, the chat writes a short ticket summary (the problem, the error, what was already tried) for the visitor to send to the help desk.
- With a backend, a tool that opens the ticket directly in the help desk's system, behind AI Connect's tool approval.

## Run it

Serve the folder with any static server, for example `npx serve .`, and open the page. To chat, use AI Wallet in a desktop browser, the TensorPass app on a phone, or sign in to OpenRouter from the chat.

Built with help from an AI coding assistant. I published, tested and adjusted it myself.
