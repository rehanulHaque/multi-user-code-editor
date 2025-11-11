# Multi-User Coding Editor

A real-time collaborative web editor that allows multiple users to code together simultaneously. Users can edit HTML, CSS, and JavaScript code and see live previews instantly.

## 🎯 Features

- **Real-Time Collaboration**: Multiple users can join the same room and code together
- **Live Preview**: See changes instantly in a live iframe preview
- **Multi-Language Support**: Edit HTML, CSS, and JavaScript simultaneously
- **Monaco Editor**: Professional code editor with syntax highlighting and auto-completion
- **Room-Based Sessions**: Create or join rooms using unique Room IDs
- **User Notifications**: Get notified when users join or leave the room
- **Responsive Design**: Works on desktop and tablet browsers

## 📁 Project Structure

```
multi-user-coding-editor/
├── backend/
│   ├── src/
│   │   └── index.ts          # Socket.io server setup
│   ├── package.json          # Backend dependencies
│   ├── tsconfig.json         # TypeScript configuration
│   └── pnpm-lock.yaml        # Dependency lock file
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Main app component with routing
│   │   ├── main.tsx          # Entry point
│   │   ├── index.css         # Global styles
│   │   ├── components/
│   │   │   ├── TextEditor.tsx    # Code editor component
│   │   │   └── PreviewFrame.tsx  # Live preview component
│   │   ├── pages/
│   │   │   ├── Home.tsx      # Room creation page
│   │   │   └── Editor.tsx    # Main editor page
│   │   └── store/
│   │       └── index.ts      # Zustand state management
│   ├── public/               # Static assets
│   ├── package.json          # Frontend dependencies
│   ├── vite.config.ts        # Vite build configuration
│   ├── tsconfig.json         # TypeScript configuration
│   └── pnpm-lock.yaml        # Dependency lock file
├── README.md                 # This file
└── package.json              # Root package configuration
```

## 🛠️ Technology Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Monaco Editor** - Professional code editor
- **Zustand** - Lightweight state management
- **Socket.io Client** - Real-time communication
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Socket.io** - WebSocket communication
- **TypeScript** - Type-safe JavaScript

## 📋 Prerequisites

Before you begin, make sure you have installed:
- **Node.js** (v16 or higher)
- **npm** or **pnpm** package manager

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone git@github.com:rehanulHaque/multi-user-code-editor.git
cd multi-user-coding-editor
```

### 2. Install Dependencies

#### Backend Setup
```bash
cd backend
pnpm install
# or
npm install
```

#### Frontend Setup
```bash
cd ../frontend
pnpm install
# or
npm install
```

## 🎮 How to Use

### Starting the Application

#### 1. Start the Backend Server
```bash
cd backend
pnpm build
# or
npm run build

pnpm dev
# or
npm run dev
```
The backend will start on `http://localhost:3000`

#### 2. Start the Frontend Development Server
```bash
cd frontend
pnpm dev
# or
npm run dev
```
The frontend will start on `http://localhost:5173`

### Creating & Joining Rooms

#### Step 1: Open Home Page
Navigate to `http://localhost:5173` in your browser

#### Step 2: Enter Details
- **Username**: Enter your name (e.g., "Alice")
- **Room ID**: Enter a unique room identifier (e.g., "room123")

#### Step 3: Create/Join Room
Click the "Create" button to create or join the room

#### Step 4: Share Room ID
Share the Room ID with other users who want to join your coding session

#### Step 5: Collaborate
Once multiple users are in the same room, they can start coding together!

## 💻 Features Explained

### Text Editor
The left side of the editor contains three separate code editors:

1. **HTML Editor** (Red indicator)
   - Write HTML markup
   - Changes update in real-time

2. **CSS Editor** (Yellow indicator)
   - Write CSS styling
   - Styles apply instantly to the preview

3. **JavaScript Editor** (Green indicator)
   - Write JavaScript code
   - Scripts execute in the preview iframe

### Live Preview
The right side shows a live preview iframe that:
- Displays your HTML, CSS, and JavaScript together
- Updates every 250ms as you type
- Executes scripts in a sandboxed environment
- Is synchronized across all users in the room

## 🔄 Real-Time Synchronization

### How It Works

1. **Local Changes**: When you type in the editor:
   - Your local state updates immediately
   - The preview updates after 250ms
   - Your changes are broadcast to other users after 500ms (debounced)

2. **Remote Updates**: When another user types:
   - You receive their updates via Socket.io
   - Your editor displays their code in real-time
   - Your local typing is not interrupted

3. **Broadcast Mechanism**:
   - Backend uses `socket.broadcast.to(roomId)` to send messages
   - This ensures users don't receive their own messages
   - Only other users in the same room receive updates

## 🔌 Socket.io Events

### Client → Server Events

| Event | Payload | Description |
|-------|---------|-------------|
| `join_room` | `{ roomId, username }` | Join or create a room |
| `doc_html` | `{ roomId, data }` | Send HTML changes |
| `doc_css` | `{ roomId, data }` | Send CSS changes |
| `doc_javascript` | `{ roomId, data }` | Send JavaScript changes |

### Server → Client Events

| Event | Payload | Description |
|-------|---------|-------------|
| `user_joined` | `{ username, message }` | Notification when user joins |
| `new_html` | `{ roomId, data }` | Receive HTML updates |
| `new_css` | `{ roomId, data }` | Receive CSS updates |
| `new_javascript` | `{ roomId, data }` | Receive JavaScript updates |

## 📊 State Management (Zustand)

The app uses Zustand for state management. Key state variables:

```typescript
{
  socket: Socket | null,           // Socket.io connection
  doc: string,                     // Compiled HTML document
  username: string,                // Current user's name
  message: string,                 // Notification messages
  html: string,                    // HTML code
  css: string,                     // CSS code
  javascript: string,              // JavaScript code
}
```

### Key Functions

- `setHtml(data)` - Update HTML code
- `setCss(data)` - Update CSS code
- `setJavascript(data)` - Update JavaScript code
- `setDoc(data)` - Update compiled document
- `createRoom(username, roomId)` - Join/create room
- `sendData(roomId)` - Broadcast changes to other users
- `getData()` - Set up socket listeners for receiving updates
- `useSocket()` - Initialize Socket.io connection

## 🔧 Configuration

### Backend Configuration
Edit `backend/src/index.ts`:
```typescript
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",  // Frontend URL
    methods: ["GET", "POST"]
  }
})

server.listen(3000, () => {           // Backend port
  console.log(`listening on *:3000`)
})
```

### Frontend Socket Connection
Edit `frontend/store/index.ts`:
```typescript
useSocket: () => {
  const socket = io("http://localhost:3000")  // Backend URL
  set({ socket })
  return socket
}
```

## 🐛 Troubleshooting

### Issue: Text disappears when typing
**Solution**: Make sure the backend is running and `socket.broadcast.to()` is used instead of `io.to()` to prevent receiving your own messages.

### Issue: Changes not syncing between users
**Solution**: 
1. Verify both users are in the same room
2. Check that the backend Socket.io server is running
3. Ensure CORS is properly configured

### Issue: Editor not responding
**Solution**:
1. Refresh the browser page
2. Clear browser cache
3. Check browser console for errors

### Issue: Preview not updating
**Solution**:
1. Check that your HTML, CSS, and JavaScript syntax is correct
2. Clear the preview cache by refreshing

## 📦 Building for Production

### Frontend Build
```bash
cd frontend
pnpm build
# or
npm run build
```
Output will be in `frontend/dist/`

### Backend Build
```bash
cd backend
pnpm build
# or
npm run build
```

## 🚀 Deployment

### Deploy Frontend
- Build the frontend with `pnpm build`
- Deploy the `dist/` folder to Netlify, Vercel, or any static host

### Deploy Backend
- Deploy the Node.js backend to Heroku, Railway, or any Node.js hosting platform
- Update the Socket.io CORS origin to your production frontend URL

## 📝 Environment Variables

Create `.env` file in backend (if needed):
```
FRONTEND_URL=http://localhost:5173
PORT=3000
```

## 🤝 How to Collaborate

1. **Start Backend**: Run backend server
2. **Start Frontend**: Run frontend dev server
3. **User 1**: Open browser, enter username and room ID, click Create
4. **User 2**: Open another browser/tab, enter same username and room ID, click Create
5. **Start Coding**: Both users can now type and see changes in real-time!

## 🎯 Example Workflow

```
1. User A (Alice) opens http://localhost:5173
2. Alice enters:
   - Username: Alice
   - Room ID: javascript-101
3. Alice clicks Create

4. User B (Bob) opens http://localhost:5173 in another tab
5. Bob enters:
   - Username: Bob
   - Room ID: javascript-101
6. Bob clicks Create

7. Both are now in the same room
8. Alice types: <h1>Hello World</h1> in HTML
9. Bob's editor shows the same HTML instantly
10. Alice adds CSS: h1 { color: red; }
11. Both see the preview update immediately
12. Bob adds JavaScript to interact with the HTML
13. All changes are synchronized in real-time
```

## ⚡ Performance Tips

1. **Debouncing**: Changes are debounced to 500ms before sending to avoid excessive network traffic
2. **250ms Preview Update**: Preview updates with a slight delay to avoid lag
3. **Broadcast Only**: Only other users receive updates, not the sender

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the code comments
3. Check browser console for errors

## 🎨 Future Enhancements

Potential features to add:
- [ ] User cursors and selections visualization
- [ ] Code diff highlighting
- [ ] Undo/Redo history
- [ ] Multiple file support
- [ ] User presence indicators
- [ ] Comment system
- [ ] Code formatting
- [ ] Export/Download code
- [ ] Dark/Light theme toggle
- [ ] Collaborative cursor positions
- [ ] Video/Audio chat integration
- [ ] Database persistence

## 📚 Learning Resources

- [Socket.io Documentation](https://socket.io/docs/)
- [React Documentation](https://react.dev/)
- [Zustand Guide](https://github.com/pmndrs/zustand)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Happy Coding! 🚀**

Made with ❤️ for collaborative development.
