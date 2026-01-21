## Description

[Dynamic tables app](https://github.com/viwnu/dynamic_tables)
This is a proof of concept where a user can create tables with a changing number and types of columns.

## Web UI

The web user interface is provided by static files built in another repository (this is a temporary solution).
After running the app locally, visit http://localhost:3000/.

## Installation

```bash
$ yarn install
```

## DB Setup

First, create a Postgres database named `dynamic_tables` (you don't need to create the DB if you start the app in Docker).
Then:

```bash
$ yarn db:migrate-prod #or dev
$ yarn db:seed-prod #or dev (if seeds don't exist, nothing happens; it's okay)
```

## Running the app

```bash
# development
# start server:
$ yarn dev

# production
$ docker compose up -d --build
```
