# Contact form mailer

A small Cloudflare Worker behind the form on `mangachasers.com/contact/`. Until it is live, the page shows only the email address.

## One-time setup (Cloudflare account that holds mangachasers.com)
1. Workers & Pages > Create > import this GitHub repository. Set the root directory to `contact-worker` and the project name to `mangachasers-contact`, then deploy.
2. In the Worker's Settings > Variables and Secrets, add a **Secret** named `TO_EMAIL`: the inbox that should get the messages. It must be a verified destination address in Email Routing.
3. Reload `mangachasers.com/contact/`. The form appears. Send a test message.

If a send fails, the reason is in the Worker's logs.
