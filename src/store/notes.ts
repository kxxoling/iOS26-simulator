import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Note {
  id: string;
  title: string;
  body: string;
  updatedAt: number;
}

interface NotesState {
  notes: Note[];
  createNote: () => string;
  updateNote: (id: string, patch: Partial<Pick<Note, "title" | "body">>) => void;
  deleteNote: (id: string) => void;
}

const now = Date.now();
const seed: Note[] = [
  {
    id: "n-welcome",
    title: "欢迎使用 备忘录",
    body:
      "这里是 iOS 26 备忘录。\n\n你可以：\n• 新建备忘录\n• 编辑并自动保存\n• 删除不需要的内容\n\n所有数据保存在本地浏览器中，刷新不会丢失。",
    updatedAt: now,
  },
  {
    id: "n-ideas",
    title: "灵感清单",
    body: "1. 研究液态玻璃材质\n2. 给 Siri 录一段新指令\n3. 整理相册",
    updatedAt: now - 3600000,
  },
];

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: seed,
      createNote: () => {
        const id = `n-${Date.now()}`;
        set((s) => ({
          notes: [
            { id, title: "新建备忘录", body: "", updatedAt: Date.now() },
            ...s.notes,
          ],
        }));
        return id;
      },
      updateNote: (id, patch) =>
        set((s) => ({
          notes: s.notes
            .map((n) =>
              n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n
            )
            .sort((a, b) => b.updatedAt - a.updatedAt),
        })),
      deleteNote: (id) =>
        set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
    }),
    { name: "ios26-notes" }
  )
);
