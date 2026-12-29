# Site Status Dashboard

A small website availability checker built with plain HTML, CSS, and JavaScript. GitLab CI/CD builds, tests, and deploys the static dashboard to GitLab Pages. A Cloudflare Worker performs on-demand checks for URLs entered by visitors.

## How it works

1. A visitor enters a public `http` or `https` URL on the dashboard.
2. `app.js` sends the URL to the Cloudflare Worker with a `POST` request.
3. The Worker requests the site and returns its URL, HTTP status, result, and check time.
4. The page displays the result. A response below HTTP 500 is reported as **UP**; a response of 500 or higher, or a request that fails, is reported as **DOWN**.
5. The browser measures the total request time. Successful checks taking at least two seconds are treated as slow.

The dashboard is a static site, so it cannot safely make arbitrary server-side checks itself. The Worker provides that server-side request. It accepts only HTTP and HTTPS URLs, restricts ports to 80 and 443, and blocks common localhost and private IP addresses.

## Technology

- HTML, CSS, and JavaScript for the dashboard
- GitLab repository for source control
- GitLab CI/CD for build, test, scheduled checks, and deployment
- GitLab Pages for static website hosting
- Cloudflare Workers for on-demand URL checks

## CI/CD pipeline

The pipeline configuration is in `.gitlab-ci.yml`. Jobs run through these stages:

### Build

Creates a `public/` folder and copies `index.html`, `styles.css`, and `app.js` into it. The folder is saved as a CI artifact for later jobs.

### Test

Checks that the generated HTML, CSS, JavaScript, and status data files exist and are not empty.

### Monitor

Runs only for scheduled pipelines. It checks the configured GitLab, GitHub, and Wikipedia URLs and writes the results to `public/status.json`.

### Deploy

The `pages` job publishes the `public/` artifact to GitLab Pages on the default branch. A successful deployment makes the site available at its Pages URL.

## Scheduled checks

A GitLab pipeline schedule runs the monitoring job periodically. To manage it, open the project and go to **Build → Pipeline schedules**. The schedule targets the `main` branch.

Scheduled checks are separate from the dashboard’s on-demand URL checks:

- The schedule checks the URLs configured in `.gitlab-ci.yml`.
- The dashboard sends the URL entered by a visitor to the Cloudflare Worker immediately.

## Run locally

Open `index.html` in a browser to view the page. To test URL checks locally, the browser must be able to reach the deployed Cloudflare Worker.

## Update and deploy

After changing the site:

```powershell
git add index.html styles.css app.js .gitlab-ci.yml README.md
git commit -m "Describe the change"
git push
```
