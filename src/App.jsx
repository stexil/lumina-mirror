import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import PresenceToggleDevTool from './components/PresenceToggleDevTool.jsx';
import ScreenNavigator from './components/ScreenNavigator.jsx';
import ClockWidget from './components/ClockWidget.jsx';
import { briefing, connection, events, tasks as initialTasks, weather } from './data/mockData.js';
import BriefingScreen from './screens/BriefingScreen.jsx';
import CalendarScreen from './screens/CalendarScreen.jsx';
import ConnectionScreen from './screens/ConnectionScreen.jsx';
import HomeScreen from './screens/HomeScreen.jsx';
import TasksScreen from './screens/TasksScreen.jsx';
import WeatherScreen from './screens/WeatherScreen.jsx';

const screens = [
  { id: 'home', label: 'Home' },
  { id: 'weather', label: 'Weather' },
  { id: 'tasks', label: 'Tasks' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'briefing', label: 'Briefing' },
  { id: 'connection', label: 'Connection' },
];

const screenTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
};

export default function App() {
  const [presenceDetected, setPresenceDetected] = useState(false);
  const [activeScreenId, setActiveScreenId] = useState('home');
  const [tasks, setTasks] = useState(initialTasks);

  const activeScreenIndex = useMemo(
    () => screens.findIndex((screen) => screen.id === activeScreenId),
    [activeScreenId],
  );

  const togglePresence = useCallback(() => {
    setPresenceDetected((current) => !current);
  }, []);

  const showScreen = useCallback((screenId) => {
    setActiveScreenId(screenId);
  }, []);

  const moveScreen = useCallback(
    (direction) => {
      setActiveScreenId((current) => {
        const currentIndex = screens.findIndex((screen) => screen.id === current);
        const nextIndex = (currentIndex + direction + screens.length) % screens.length;
        return screens[nextIndex].id;
      });
    },
    [],
  );

  const addTask = useCallback((title) => {
    setTasks((currentTasks) => [
      {
        id: `task-${Date.now()}`,
        title,
        due: 'Today',
        priority: 'Medium',
        completed: false,
      },
      ...currentTasks,
    ]);
  }, []);

  useEffect(() => {
    if (presenceDetected) {
      setActiveScreenId('home');
    }
  }, [presenceDetected]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.repeat) {
        return;
      }

      const isTyping =
        event.target instanceof HTMLElement &&
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName);

      if (isTyping) {
        return;
      }

      if (event.key.toLowerCase() === 'p') {
        togglePresence();
        return;
      }

      if (!presenceDetected) {
        return;
      }

      if (event.key === 'ArrowRight') {
        moveScreen(1);
        return;
      }

      if (event.key === 'ArrowLeft') {
        moveScreen(-1);
        return;
      }

      const numberKey = Number(event.key);
      if (numberKey >= 1 && numberKey <= screens.length) {
        showScreen(screens[numberKey - 1].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveScreen, presenceDetected, showScreen, togglePresence]);

  const activeScreen = useMemo(() => {
    switch (activeScreenId) {
      case 'weather':
        return <WeatherScreen weather={weather} />;
      case 'tasks':
        return <TasksScreen tasks={tasks} onAddTask={addTask} isActive={presenceDetected} />;
      case 'calendar':
        return <CalendarScreen events={events} />;
      case 'briefing':
        return <BriefingScreen briefing={briefing} />;
      case 'connection':
        return <ConnectionScreen connection={connection} />;
      case 'home':
      default:
        return <HomeScreen weather={weather} tasks={tasks} events={events} briefing={briefing} connection={connection} onNavigate={showScreen} />;
    }
  }, [activeScreenId, addTask, presenceDetected, showScreen, tasks]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-mirror-black bg-radial-fade text-white">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[length:100%_6px] opacity-20" />
      <div className="pointer-events-none absolute inset-x-16 top-8 h-px opacity-40 hairline" />

      <AnimatePresence mode="wait">
        {!presenceDetected ? (
          <motion.div
            key="idle"
            className="grid h-full place-items-center px-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4 }}
          >
            <ClockWidget />
          </motion.div>
        ) : (
          <motion.div
            key={`active-${activeScreenId}`}
            className="h-full"
            {...screenTransition}
          >
            {activeScreen}
          </motion.div>
        )}
      </AnimatePresence>

      {presenceDetected ? (
        <ScreenNavigator screens={screens} activeScreenId={screens[activeScreenIndex]?.id ?? 'home'} />
      ) : null}

      <PresenceToggleDevTool presenceDetected={presenceDetected} onToggle={togglePresence} />
    </main>
  );
}
