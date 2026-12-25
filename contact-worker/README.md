# Contact form mailer

A small Cloudflare Worker behind the form on `mangachasers.com/contact/`. Until it is live, the page shows only the email address.

Live since 2026-12-25 at `https://mangachasers-contact.mangachaser.workers.dev/`, in the Cloudflare account that holds mangachasers.com. It uses this address because a redirect rule on the domain sends its proxied subdomains to WordPress.

## Changing it
The Worker isn't linked to this repository. After editing `src/index.js`, paste it into Workers & Pages > `mangachasers-contact` > Edit code and deploy.

Its settings (as in `wrangler.toml`): an Email Service binding `EMAIL`, a rate limiter `LIMITER`, and a secret `TO_EMAIL`, the inbox that gets the messages. That inbox must be a verified destination address in Email Routing.

If a send fails, the reason is in the Worker's logs.
