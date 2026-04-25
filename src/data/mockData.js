export const weather = {
  location: 'Workshop',
  temperature: 67,
  condition: 'Clear',
  feelsLike: 65,
  high: 72,
  low: 54,
  humidity: 42,
  wind: '5 mph',
  forecast: [
    'Clear through the afternoon.',
    'Cooler air after sunset.',
    'No rain expected overnight.',
  ],
};

export const events = [
  {
    time: '08:30',
    title: 'Parts inventory check',
    meta: 'Garage bench',
  },
  {
    time: '12:00',
    title: 'Lunch with Sam',
    meta: 'Downtown',
  },
  {
    time: '18:15',
    title: 'Mirror enclosure fit test',
    meta: 'Project room',
  },
];

export const briefing = [
  'Light traffic on the usual route.',
  'No rain expected before midnight.',
  'Battery backup health is nominal.',
];

export const tasks = [
  {
    id: 'task-1',
    title: 'Measure mirror frame standoffs',
    due: '09:30',
    priority: 'High',
    completed: false,
  },
  {
    id: 'task-2',
    title: 'Order low-profile HDMI adapter',
    due: 'Today',
    priority: 'Medium',
    completed: false,
  },
  {
    id: 'task-3',
    title: 'Check kiosk autostart service',
    due: 'Tomorrow',
    priority: 'Low',
    completed: false,
  },
];

// Replace imageUrl and message here during development, or swap for a backend API response later.
// Backend shape: { imageUrl: string, message: string, date: string }
export const connection = {
  senderName: 'Steven',
  imageUrl: 'https://picsum.photos/seed/lumina-connection/400/400',
  message: 'Thinking of you today. You\'re doing amazing.',
  date: '2026-04-25',
};

export const statuses = [
  {
    id: 'wifi',
    label: 'Wi-Fi',
    value: 'Connected',
    healthy: true,
  },
  {
    id: 'mic',
    label: 'Mic',
    value: 'Ready',
    healthy: true,
  },
  {
    id: 'presence',
    label: 'Presence',
    value: 'Detected',
    healthy: true,
  },
  {
    id: 'calendar',
    label: 'Calendar',
    value: 'Connected',
    healthy: true,
  },
];
