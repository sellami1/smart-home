# Smart Home Device Manager — Angular Frontend

A clean, production-minded Angular frontend to manage smart home devices (list, add, toggle status, edit name, delete).
Built with reactive patterns: typed models, a service layer, a single `vm$` view-model observable, `OnPush` change detection, per-device action state management, and simple form validation.

---

## Table of contents

* [Features](#features)
* [Prerequisites](#prerequisites)
* [Quick start](#quick-start)
* [Environment / Configuration](#environment--configuration)
* [Available scripts](#available-scripts)
* [Project structure](#project-structure)
* [API contract (expected backend)](#api-contract-expected-backend)
* [Implementation notes & patterns](#implementation-notes--patterns)
* [Testing](#testing)
* [Troubleshooting](#troubleshooting)
* [Possible improvements](#possible-improvements)
* [License](#license)

---

## Features

* List devices in responsive cards (name, `_id`, status badge)
* Add new device (create form with validation)
* Toggle device status (ON / OFF)
* Inline edit device name (save / cancel, Enter/Escape key support)
* Delete device (confirmation)
* Per-device action locking (prevents concurrent actions on the same device)
* Loading / error states and retry
* Bootstrap-ready markup (easy to swap to Material)

---

## Prerequisites

* Node.js (v16+ recommended)
* npm (or yarn)
* Angular CLI (optional but convenient): `npm i -g @angular/cli`

This project assumes a standard Angular workspace (created with `ng new` or similar).

---

## Quick start

1. Clone the repo (or copy the frontend files into your Angular app).
2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Configure the API base URL in `src/environments/environment.ts` (see below).
4. Run the dev server:

```bash
npm start
# or
ng serve
```

Open `http://localhost:4200` in your browser.

---

## Environment / Configuration

The frontend expects a single environment variable `apiBaseUrl` used by the service:

`src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api' // example — adjust to your backend
};
```

For production build, update `src/environments/environment.prod.ts` accordingly.

---

## Available scripts

Common npm scripts (add to `package.json` if not present):

```json
{
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build --configuration production",
    "test": "ng test",
    "lint": "ng lint",
    "e2e": "ng e2e"
  }
}
```

Run `npm run <script>` as needed.

---

## Project structure (relevant files)

```
src/
  app/
    models/
      device.model.ts            # Device interface
    services/
      devices.service.ts         # HTTP calls to backend
    components/
      smart-devices/
        smart-devices.component.ts
        smart-devices.component.html
        smart-devices.component.css
    app.module.ts
  environments/
    environment.ts
    environment.prod.ts
```

---

## API contract (expected backend)

The frontend assumes a REST API with the following endpoints. Adjust `DevicesService` if your API differs.

* `GET /devices`

  * Response: `200 OK`

  ```json
  [
    { "_id": "abc123", "name": "Lamp", "status": true },
    { "_id": "def456", "name": "Heater", "status": false }
  ]
  ```

* `POST /devices`

  * Request body:

  ```json
  { "name": "New device", "status": false }
  ```

  * Response: `201 Created` (single device object)

* `PATCH /devices/:id` (update name or status)

  * Request body examples:

    * Update status: `{ "status": true }`
    * Update name: `{ "name": "New name" }`
  * Response: updated device object

* `DELETE /devices/:id`

  * Response: `204 No Content` or `200 OK`

### Mock backend (optional)

You can use `json-server` or `node json-server` as a quick mock:

`db.json` example:

```json
{
  "devices": [
    { "_id": "1", "name": "Lamp", "status": true },
    { "_id": "2", "name": "Heater", "status": false }
  ]
}
```

Note: `json-server` uses `id` by default — adapt the frontend or write a small wrapper so `_id` is returned.

---

## Implementation notes & patterns

* **Typed models**: `Device` interface ensures compile-time safety.
* **Service layer**: `DevicesService` encapsulates HTTP operations and sets a single place to change endpoints or headers.
* **Reactive component**: `vm$` (view-model observable) holds `{ devices, loading, error }` and is consumed via the `async` pipe in the template — no manual subscriptions for list rendering.
* **Per-device action state**: `BehaviorSubject<Set<string>>` used to track which device ids are currently in-progress (toggle/delete/update), enabling buttons to be disabled while actions run.
* **OnPush change detection**: better performance and predictable update model.
* **Form validation**: create and edit forms validate `required` and `maxlength`.
* **Pessimistic updates**: the UI waits for server confirmation and then reloads the list. (You could implement optimistic updates for snappier UX.)

---

## Testing

* Unit tests: `npm test` (uses Karma/Jasmine by default in Angular CLI projects).
* E2E tests: `npm run e2e` (Protractor or Playwright depending on setup).

Write unit tests for `DevicesService` (mock `HttpClient`) and `SmartDevicesComponent` (stub `DevicesService` and test UI flows: create, toggle, edit, delete, in-progress states).

---

## Troubleshooting

* **`never[]` or weird typing errors**: ensure service methods return correctly typed observables: `getDevices(): Observable<Device[]> { return this.http.get<Device[]>(this.base); }`
* **CORS errors**: enable CORS on your backend or use a proxy during development (`proxy.conf.json`) and run `ng serve --proxy-config proxy.conf.json`.
* **IDs mismatch**: if your backend returns `id` instead of `_id`, either adapt the model or map the API response in the service.

---

## Possible improvements

* Replace Bootstrap with Angular Material for richer components (dialogs, snackbars, switches).
* Add optimistic UI updates with rollback on failure.
* Add per-device web-socket or SSE updates for real-time status.
* Add pagination or search if device list becomes large.
* Add unit & e2e tests, CI pipeline, linting rules, prettier.
* Add toasts/notifications for success/failure toasts (e.g., `ngx-toastr` or Angular Material snackbars).

---

## Contributing

Contributions, fixes, and improvements are welcome. Open issues/pull requests and follow standard Angular style and lint rules.

---

## License

No License