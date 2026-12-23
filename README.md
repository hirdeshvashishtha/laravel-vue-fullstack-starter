# Laravel Vue Full-stack Starter

A reusable Laravel API and Vue task workspace. It includes a persistent task demo, validation, automated API tests and a GitHub Actions workflow.

## Included integrations

| Tool | Purpose |
| --- | --- |
| Laravel 12 | API routes, validation and database access |
| Vue 3 | Reactive user interface |
| Pinia | Shared frontend state |
| Vue Router | Client-side navigation |
| Vite + Vue plugin | Development server and production builds |
| Laravel Vite plugin | Connects Vite assets to Blade |
| PHPUnit | API feature tests |
| GitHub Actions | Build and test on pushes and pull requests |
| SQLite | Local persistent storage |

## Requirements

PHP 8.2+ with PDO SQLite, mbstring and XML extensions, Composer 2, and Node.js 22.12+ with npm.

## Quick start

```bash
git clone https://github.com/hirdeshvashishtha/laravel-vue-fullstack-starter.git
cd laravel-vue-fullstack-starter
composer install
npm ci
cp .env.example .env
php artisan key:generate
```

Create the SQLite database if it does not exist.

```bash
touch database/database.sqlite
php artisan migrate
```

On PowerShell use `Copy-Item .env.example .env` and `New-Item -ItemType File database/database.sqlite` in place of `cp` and `touch`.

Start the frontend and backend in separate terminals.

```bash
npm run dev
```

```bash
php artisan serve
```

Open http://localhost:8000. Add, complete and delete a task to verify persistence.

## API

| Method | Path | Body |
| --- | --- | --- |
| GET | /api/tasks | None |
| POST | /api/tasks | `{"title":"Review release"}` |
| PATCH | /api/tasks/{id} | `{"completed":true}` |
| DELETE | /api/tasks/{id} | None |

Requests return JSON except successful deletes, which return HTTP 204. Invalid input returns HTTP 422. The list returns the newest 100 tasks.

## Checks

```bash
php vendor/bin/phpunit
npm run build
```

The PHPUnit suite uses an in-memory SQLite database. GitHub Actions runs both checks on pushes and pull requests. The committed `composer.lock` and `package-lock.json` files keep dependency installs reproducible. Update them deliberately with `composer update` and `npm update`, then rerun the checks.

## Project structure

- `app/Http/Controllers` handles API requests.
- `app/Models` and `database/migrations` define persistence.
- `resources/js` contains Vue components, routes and Pinia stores.
- `routes` defines web and API endpoints.
- `tests/Feature` exercises the API.

## Security and deployment

This demo exposes an unauthenticated task API. Before deploying to a shared or public environment, add authentication and authorization (for example Laravel Sanctum and policies), request throttling, appropriate CORS settings and monitoring. Set `APP_DEBUG=false`, use HTTPS, manage secrets outside Git and configure a production database and backups as appropriate. Run `npm run build` for production assets and serve the application from the `public` directory.

## Extending

Add API endpoints in `routes/api.php`, register new views in the router in `resources/js/main.js`, and add feature tests for changes. Contributions should include setup notes and tests for new behavior.

## License

MIT. See [LICENSE](LICENSE).
