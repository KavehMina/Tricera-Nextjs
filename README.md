This is a flashcard app written with [Next.js](https://nextjs.org) using [Prisma](https://www.prisma.io)
## Getting Started

First, install the dependencies:

```bash
pnpm i
```
Then, create a .env file at the root of the project and write the db path in it. e.g.:

```bash
DATABASE_URL="file:./dev.db"
```

Then, run the prisma generation and migration commands:

```bash
pnpm prisma generate

pnpm prisma migrate dev
```

Finally, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.


