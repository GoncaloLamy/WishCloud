# AGENTS.md

## Stack
Node.js, Express 5, MongoDB with Mongoose, CommonJS (require) in src. Tests: Vitest and Supertest.

## Structure
- routes -> controllers -> services -> repositories -> models. Each layer only calls the one below it.
- Controllers only read the request and send the response. Business rules live in services. Only repositories talk to the database.
- Models: `mongoose.models.X || mongoose.model(...)`.
- Errors go through the errorHandler in src/middleware.
- src/app.js builds and exports the app and never calls listen. Only src/server.js starts the server.
- The frontend is plain HTML, CSS and JS in public, served with express.static before errorHandler.

## Fixed API contract (product owner tests)
- GET /api/wishes returns 200 and an array of at least 3 wishes, each with id and title.
- POST /api/reservations with wishId and guestId. Missing fields give 400 and a body with `error`.
- Never edit tests/api.test.js.

## Commands
- `npm test` runs all tests.
- `npx vitest run -t "test name"` runs one test.
- Tests connect to the test database `wishcloud-test` and seed 1 wishlist, 3 wishes and the users Alma, Noah and Emma in tests/setup.js. Tests never connect themselves.

## Error status
- Missing wish, wishlist or user: 404.
- Invalid input or invalid id: 400.
- Wish already reserved, or release of a reservation that is not active: 409.
- Reserving a wish on your own wishlist: 403.
- Always a clear `error` message, and no data changed on failure.

## Workflow
- A prompt that names a failing test is the whole task.
- Stop and say so if the test is missing or already passes.
- Never edit existing tests.
- Write the smallest code that makes the test pass, then run `npm test`.
- When green, remove duplication, then run `npm test` again.
- Implement only what the named failing test requires. Do not add other endpoints, cases or status codes.

## Patterns
- Owner and guest view: the service compares the `x-user-id` header with `wishlist.ownerId`. The owner's response never contains `reserved`, the reservation or the guest id. Hiding it in the frontend or with CSS is not enough.
- A request without a user is treated as a guest, never rejected.
- Identity is simulated: the user comes from the `x-user-id` header (views) and `guestId` (reservation). The server checks that the user exists. The limitation (the client can claim any id) is documented in README.
- Reserving a wish is one atomic database operation. One active reservation per wish is enforced by a unique index on `wishId`, not only by a check in code. A duplicate key error is returned as 409. Never read then write in two steps.
- The service rejects a user who owns the wishlist of the wish (403) before saving anything.
- Releasing a reservation makes the wish free again. Releasing twice returns 409 and changes nothing else.
- Concurrency tests send requests with Promise.all, not one after another.
- Only catch errors that are handled.
- Frontend: fetch from the API, insert text with textContent, never innerHTML.