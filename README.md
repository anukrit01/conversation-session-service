## Conversation Session Service

### Setup
- Node.js 18+
- Docker Desktop
- MongoDB (via Docker)

### Run MongoDB
docker compose up -d

### Install Dependencies
cd src
npm install

### Run Application
npm run start:dev

### Assumptions
- sessionId is externally generated
- Events are immutable
- Pagination uses limit + offset
