# lumina-mirror
Lumina Mirror is an open-source AI-powered smart mirror built entirely from salvaged hardware. Designed around sustainability and low cost, it repurposes a Dell Latitude E6430 laptop motherboard and LCD panel into a wall-mounted ambient display with a conversational AI assistant.

## Smart Mirror Dashboard

Lightweight React, Vite, Tailwind CSS, and Framer Motion dashboard for a mostly-black two-way mirror display. The current app uses mock data and a mock `presenceDetected` state.

### File Structure

```text
lumina-mirror/
  index.html
  package.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
  src/
    App.jsx
    main.jsx
    styles.css
    components/
      AddTaskInline.jsx
      BriefingWidget.jsx
      CalendarWidget.jsx
      ClockWidget.jsx
      PresenceToggleDevTool.jsx
      ScreenNavigator.jsx
      StatusBar.jsx
      WeatherWidget.jsx
    data/
      mockData.js
    screens/
      BriefingScreen.jsx
      CalendarScreen.jsx
      HomeScreen.jsx
      TasksScreen.jsx
      WeatherScreen.jsx
```

### Setup

Install Node.js 20 LTS or newer, then run:

```bash
npm install
npm run dev
```

Vite will print a local URL, usually:

```text
http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

### Controls

Press `p` to toggle mock presence detection.

- Idle state: clock and date only.
- Active home state: compact clock, weather summary, next tasks, and command hint.
- `ArrowLeft` / `ArrowRight`: switch screens while active.
- `1`: Home.
- `2`: Weather.
- `3`: Tasks.
- `4`: Calendar.
- `5`: Briefing / AI.
- `a`: open add-task input on the Tasks screen.
- `Escape`: close add-task input.
- `Enter`: save a new local task while the add-task input is open.

### Chromium Kiosk Mode

After building or running the dev server, launch Chromium on the mirror hardware with a URL that points to the running app:

```bash
chromium-browser \
  --kiosk \
  --noerrdialogs \
  --disable-infobars \
  --autoplay-policy=no-user-gesture-required \
  http://localhost:5173
```

For a production build, serve `dist/` from a lightweight local server or system service, then point Chromium at that local URL.
