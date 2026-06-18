import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, ChevronLeft, Trash2, Search } from "lucide-react";
import { useNotesStore, type Note } from "@/store/notes";
import { formatRelative } from "@/lib/format";
import { useSystemStore } from "@/store/system";

export default function Notes() {
  const dark = useSystemStore((s) => s.darkMode);
  const notes = useNotesStore((s) => s.notes);
  const createNote = useNotesStore((s) => s.createNote);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query.toLowerCase()) ||
      n.body.toLowerCase().includes(query.toLowerCase())
  );
  const active = notes.find((n) => n.id === activeId);

  const openNew = () => setActiveId(createNote());

  return (
    <div className={`relative h-full w-full ${dark ? "frost-dark text-white" : "frost-light text-black"}`}>
      <AnimatePresence mode="popLayout">
        {active ? (
          <motion.div
            key="editor"
            initial={{ x: 320 }} animate={{ x: 0 }} exit={{ x: 320 }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="flex h-full flex-col px-4 pt-14"
          >
            <Editor note={active} onBack={() => setActiveId(null)} dark={dark} />
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ opacity: 0 }}
            className="ios-scroll h-full overflow-y-auto px-4 pt-14 pb-20"
          >
            <div className="mb-3 flex items-center justify-between">
              <h1 className="text-3xl font-bold">备忘录</h1>
            </div>
            <div className={`mb-4 flex items-center gap-2 rounded-xl px-3 py-2 ${dark ? "bg-white/10" : "bg-black/5"}`}>
              <Search size={16} className="opacity-50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索"
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <div className="overflow-hidden rounded-2xl">
              {filtered.map((n, i) => (
                <button
                  key={n.id}
                  onClick={() => setActiveId(n.id)}
                  className={`flex w-full flex-col items-start px-4 py-3 text-left ${
                    dark ? "bg-white/10" : "bg-white"
                  } ${i !== filtered.length - 1 ? (dark ? "border-b border-white/10" : "border-b border-black/5") : ""} ${i === 0 ? "rounded-t-2xl" : ""} ${i === filtered.length - 1 ? "rounded-b-2xl" : ""}`}
                >
                  <div className="w-full truncate text-base font-semibold">{n.title || "新建备忘录"}</div>
                  <div className="flex w-full gap-2 text-xs opacity-50">
                    <span>{formatRelative(n.updatedAt)}</span>
                    <span className="flex-1 truncate">{n.body.slice(0, 30) || "没有附加文本"}</span>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="py-16 text-center text-sm opacity-40">没有找到备忘录</div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* New button */}
      {!active && (
        <button
          onClick={openNew}
          className="absolute bottom-24 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-ios-yellow text-black shadow-xl"
        >
          <Plus size={26} />
        </button>
      )}
    </div>
  );
}

function Editor({ note, onBack, dark }: { note: Note; onBack: () => void; dark: boolean }) {
  const updateNote = useNotesStore((s) => s.updateNote);
  const deleteNote = useNotesStore((s) => s.deleteNote);
  const [title, setTitle] = useState(note.title);
  const [body, setBody] = useState(note.body);

  const save = () => updateNote(note.id, { title, body });

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <button onClick={() => { save(); onBack(); }} className="flex items-center text-ios-yellow">
          <ChevronLeft size={24} />
          <span>备忘录</span>
        </button>
        <button
          onClick={() => { deleteNote(note.id); onBack(); }}
          className="text-ios-red"
        >
          <Trash2 size={20} />
        </button>
      </div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={save}
        placeholder="标题"
        className="bg-transparent text-2xl font-bold outline-none"
      />
      <div className="mt-1 text-xs opacity-40">{formatRelative(note.updatedAt)}</div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        onBlur={save}
        placeholder="开始输入…"
        className={`ios-scroll mt-3 flex-1 resize-none bg-transparent text-[17px] leading-relaxed outline-none ${dark ? "text-white" : "text-black"}`}
      />
    </>
  );
}
