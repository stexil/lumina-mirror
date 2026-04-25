import { useEffect, useRef, useState } from 'react';

export default function AddTaskInline({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setTitle('');
    }
  }, [isOpen]);

  if (!isOpen) {
    return (
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/24">
        Press A to add task
      </p>
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      onClose();
      return;
    }

    onSave(cleanTitle);
    setTitle('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl items-center gap-3 border-b border-mirror-accent/30 pb-3"
    >
      <input
        ref={inputRef}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="New task"
        className="min-w-0 flex-1 bg-transparent text-2xl font-light text-white outline-none placeholder:text-white/22"
      />
      <button
        type="submit"
        className="rounded-full border border-white/12 px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] text-white/52 transition hover:border-mirror-accent/40 hover:text-mirror-accent"
      >
        Save
      </button>
    </form>
  );
}
