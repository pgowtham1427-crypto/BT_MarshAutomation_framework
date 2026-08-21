# BT_MarshAutomation_framework

Test automation framework for UI and API testing, built with [Playwright](https://playwright.dev/) and TypeScript.

## Project structure

```
├── playwright.config.ts   # Test runner config (projects, reporters, baseURL, etc.)
├── tsconfig.json          # TypeScript config + path aliases (@pages, @utils, @fixtures)
├── src/
│   ├── pages/              # Page Object Model classes for UI tests
│   ├── fixtures/           # Custom Playwright fixtures (page objects, test data, etc.)
│   └── utils/              # Shared helpers (e.g. API client)
├── tests/
│   ├── ui/                 # Browser-based UI tests (chromium project)
│   └── api/                 # API tests (api project, no browser)
└── reports/                # HTML report + traces/screenshots/videos (git-ignored)
```

## Setup

```bash
npm install
cp .env.example .env   # then edit BASE_URL / API_BASE_URL for your target app
```

Browsers are managed by Playwright. If you're not running in an environment with
Playwright's browsers preinstalled, run `npx playwright install` once. (This
repo's `playwright.config.ts` pins `launchOptions.executablePath` to a
preinstalled Chromium path for sandboxed dev environments — override with the
`PW_CHROMIUM_PATH` env var, or remove it entirely to use Playwright's normal
managed browser download.)

## Running tests

```bash
npm test              # run everything (UI + API)
npm run test:ui       # UI tests only
npm run test:api      # API tests only
npm run test:headed   # UI tests with a visible browser
npm run test:debug    # Playwright inspector / step-through debugging
npm run report        # open the last HTML report
npm run typecheck     # TypeScript type checking, no build output
```

## Writing tests

- **UI tests** go in `tests/ui/`, using Page Object classes from `src/pages/`
  exposed through the fixture in `src/fixtures/pageFixtures.ts`. Add new pages
  by extending `BasePage` and registering them as a fixture.
- **API tests** go in `tests/api/`, using `ApiClient` (`src/utils/apiClient.ts`)
  which wraps Playwright's `APIRequestContext` for typed JSON requests.
- Configure target environments via `.env` (`BASE_URL` for the UI project,
  `API_BASE_URL` for the API project) instead of hardcoding URLs in tests.

## Reports

Test runs produce an HTML report in `reports/html-report`, with traces on
first retry and screenshots/video on failure, viewable via `npm run report`.
