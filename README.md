# UUID Factory API

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Fastify-4-000000?logo=fastify&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
A high-performance ID generation service supporting UUID v4/v7, ULID, nanoid, and cuid2.

## Features
- Batch generation support
- In-memory persistence
- Typed schema validation with Zod

## Tech Stack
- Node.js, Fastify, TypeScript, Zod

## Getting Started
1. `npm install`
2. `npm run dev`

## API Reference
| Method | Path | Description |
| --- | --- | --- |
| GET | /api/ids | List all generated IDs |
| POST | /api/ids/generate | Create new ID(s) |
| GET | /api/ids/:id | Get single ID detail |

## Project Structure
- src/routes (API endpoints)
- src/services (Logic)
- src/store (Data)

## Available Scripts
- `npm run dev`: Start watch mode
- `npm run build`: Compile TS

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)