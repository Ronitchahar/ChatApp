# Chat App

This is a React-based real-time chat application that connects to the WebSocket echo server.

## Project Structure

- `src/App.jsx` - Main app component
- `src/ChatApp.jsx` - Chat interface component
- `src/main.jsx` - React app entry point
- `src/App.css` - Chat app styles
- `src/index.css` - Global styles and CSS variables

## Features Implemented

- WebSocket connection to `wss://echo.websocket.org`
- Connection status tracking (Connecting..., Connected, Disconnected)
- Send messages via button or Enter key
- Clear chat history
- Responsive UI with dark mode support

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```
