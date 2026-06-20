# Real-Time Chat Application using Serverless

A real-time messaging app built using AWS serverless architecture.

## Objective
Build a real-time messaging app using serverless architecture with:
- AWS Lambda
- API Gateway (WebSocket API)
- DynamoDB for storing connections and messages
- WebSockets for real-time updates

## Architecture
- **API Gateway WebSocket API** — manages client connections and routes messages
  - `$connect` route → triggers Lambda to save connection ID
  - `$disconnect` route → triggers Lambda to remove connection ID
  - `sendMessage` route → triggers Lambda to save and broadcast messages
- **AWS Lambda** — three functions handle connect, disconnect, and message broadcasting
- **DynamoDB**
  - `ChatConnections` table — tracks active WebSocket connections
  - `messages` table — stores chat message history
- **Frontend** — simple HTML/JS page (`chat.html`) using the native WebSocket API

## Files
- `connect.js` — Lambda function for the `$connect` route
- `disconnect.js` — Lambda function for the `$disconnect` route
- `sendMessage.js` — Lambda function for the `sendMessage` route (saves message + broadcasts to all connected clients)
- `chat.html` — frontend chat client

## How it works
1. Client opens a WebSocket connection → `$connect` Lambda stores the connection ID in DynamoDB
2. Client sends a message via `{"action": "sendMessage", "message": "..."}`
3. `sendMessage` Lambda saves the message to DynamoDB and broadcasts it to all active connections using the API Gateway Management API (`postToConnection`)
4. When a client disconnects, `$disconnect` Lambda removes their connection ID from DynamoDB

## Live Demo
WebSocket endpoint: `wss://urdizxw925.execute-api.us-east-1.amazonaws.com/production`

To test, open `chat.html` in a browser, or connect using a tool like `wscat`:
```bash
wscat -c wss://urdizxw925.execute-api.us-east-1.amazonaws.com/production
```
Then send:
```json
{"action":"sendMessage","message":"hello world"}
```
