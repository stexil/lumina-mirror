import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import AddTaskInline from '../components/AddTaskInline.jsx';

export default function TasksScreen({ tasks, onAddTask, isActive }) {
  const [isAdding, setIsAdding] = useState(false);

  const closeAddTask = useCallback(() => setIsAdding(false), []);

  useEffect(() => {
    if (!isActive) {
      setIsAdding(false);
      return;
    }

    const onKeyDown = (event) => {
      if (event.repeat) {
        return;
      }

      if (event.key.toLowerCase() === 'a' && !isAdding) {
        event.preventDefault();
        setIsAdding(true);
      }

      if (event.key === 'Escape') {
        closeAddTask();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAddTask, isActive, isAdding]);

  const handleSave = (title) => {
    onAddTask(title);
    setIsAdding(false);
  };

  return (
    <section className="mx-auto flex h-full w-full max-w-4xl flex-col justify-center px-16 py-14">
      <div className="mb-12 flex items-end justify-between gap-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-mirror-muted">Tasks</p>
          <h1 className="mt-4 text-5xl font-light text-white">Focus queue</h1>
        </div>
        <AddTaskInline isOpen={isAdding} onClose={closeAddTask} onSave={handleSave} />
      </div>

      <div className="space-y-7">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.article
              key={task.id}
              className="grid grid-cols-[5.5rem_1fr_7rem] items-baseline gap-6 border-b border-white/10 pb-6"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <time className="font-mono text-sm text-mirror-accent/82">{task.due}</time>
              <h2 className="text-2xl font-light leading-snug text-white/88">{task.title}</h2>
              <p className="text-right font-mono text-xs uppercase tracking-[0.18em] text-white/30">
                {task.priority}
              </p>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
