# Chat App

A small group chat app built with Express, EJS, Socket.IO, and MongoDB. Groups and chat messages are stored in MongoDB.

## Setup

1. Install Node.js and make sure MongoDB is available.
2. From this directory, install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file and set your MongoDB connection string:

   ```env
   DB_URL=mongodb://127.0.0.1:27017/chat_app
   ```

4. Start the server:

   ```bash
   node index.js
   ```

The app listens on `http://localhost:3000`.

## Routes

- `GET /group` — open the group creation form.
- `POST /group` — create a group using the submitted `name`.
- `GET /chat/:roomid/:user` — join a chat using a MongoDB group ID as `roomid` and a display name as `user`.

Messages are sent to other connected users in the same room in real time and saved to MongoDB.
