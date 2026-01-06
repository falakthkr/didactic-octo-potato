"use client";

import { useNotes } from "@/hooks/useNotes";
import { Sidebar } from "@/components/Sidebar";
import { Editor } from "@/components/notes/Editor";
import { CommandMenu } from "@/components/CommandMenu";
import { Button, Spinner, Drawer, DrawerContent, DrawerHeader, DrawerBody, Tooltip } from "@heroui/react";
import { History, Cloud, CheckCircle2, MoreHorizontal, ArrowRight, LayoutGrid, Clock, Star, FileText } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { toast, Toaster } from "sonner";

export default function Home() {
  const { notes, activeNoteId, setActiveNoteId, createNote, updateNote, deleteNote, saveVersion, restoreVersion, isReady, toggleFavorite, createTemplate } = useNotes();
  const [savingStatus, setSavingStatus] = useState<"saved" | "saving">("saved");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [view, setView] = useState<"all" | "favorites">("all");
  const [editor, setEditor] = useState<any>(null);
  const [isCommandMenuOpen, setIsCommandMenuOpen] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId);
  const displayedNotes = view === "favorites" ? notes.filter(n => n.isFavorite) : notes;

  useEffect(() => {
    if (activeNote) {
      setSavingStatus("saving");
      const timer = setTimeout(() => setSavingStatus("saved"), 800);
      return () => clearTimeout(timer);
    }
  }, [activeNote?.content, activeNote?.title]);

  useEffect(() => {
    if (!editor) return;
  }, [editor]);

  if (!isReady) {
    return <div className="h-screen w-full flex items-center justify-center bg-background"><Spinner size="lg" color="current" /></div>;
  }

  const Dashboard = () => (
    <div className="flex-1 overflow-y-auto p-8 sm:p-12 no-scrollbar">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Good Morning, {notes[0]?.title ? "Creator" : "Falak"}</h1>
          <p className="text-default-400 text-lg">You have {notes.length} notes in your workspace.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <button
            onClick={createNote}
            className="group relative h-32 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 p-6 text-left hover:scale-[1.02] transition-transform overflow-hidden"
          >
            <div className="absolute top-4 right-4 bg-blue-500 text-white rounded-full p-2 group-hover:rotate-90 transition-transform">
              <ArrowRight size={16} />
            </div>
            <div className="mt-auto absolute bottom-6 left-6">
              <p className="font-bold text-lg text-blue-600 dark:text-blue-400">New Note</p>
              <p className="text-xs text-blue-500/70">Create a blank canvas</p>
            </div>
          </button>

          <button
            onClick={() => {
              createTemplate("Meeting Notes", "<h1>Meeting Agenda</h1><ul><li>Attendees:</li><li>Goal:</li></ul><h2>Action Items</h2><ul><li>[ ] </li></ul>");
              toast.success("Created from template");
            }}
            className="group relative h-32 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 p-6 text-left hover:scale-[1.02] transition-transform overflow-hidden"
          >
            <div className="absolute top-4 right-4 bg-purple-500 text-white rounded-full p-2">
              <LayoutGrid size={16} />
            </div>
            <div className="mt-auto absolute bottom-6 left-6">
              <p className="font-bold text-lg text-purple-600 dark:text-purple-400">Templates</p>
              <p className="text-xs text-purple-500/70">Start from a blueprint</p>
            </div>
          </button>

          <button
            onClick={() => setView(view === "favorites" ? "all" : "favorites")}
            className={cn(
              "group relative h-32 rounded-2xl border p-6 text-left hover:scale-[1.02] transition-transform overflow-hidden",
              view === "favorites"
                ? "bg-amber-500/20 border-amber-500 ring-2 ring-amber-500/20"
                : "bg-gradient-to-br from-amber-500/10 to-amber-600/5 border-amber-500/20"
            )}
          >
            <div className="absolute top-4 right-4 bg-amber-500 text-white rounded-full p-2">
              <Star size={16} fill={view === "favorites" ? "currentColor" : "none"} />
            </div>
            <div className="mt-auto absolute bottom-6 left-6">
              <p className="font-bold text-lg text-amber-600 dark:text-amber-400">
                {view === "favorites" ? "Show All" : "Favorites"}
              </p>
              <p className="text-xs text-amber-500/70">
                {view === "favorites" ? "Back to all notes" : "Access pinned notes"}
              </p>
            </div>
          </button>
        </div>

        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              {view === "favorites" ? <Star size={20} className="text-amber-500" fill="currentColor" /> : <Clock size={20} className="text-default-400" />}
              {view === "favorites" ? "Starred Notes" : "Recent Activity"}
            </h2>
          </div>

          {displayedNotes.length === 0 ? (
            <div className="h-40 rounded-2xl border border-dashed border-default-200 flex flex-col gap-2 items-center justify-center text-default-400 text-sm">
              {view === "favorites" ? (
                <>
                  <Star size={24} className="opacity-20" />
                  <p>No favorites yet. Star a note to see it here.</p>
                </>
              ) : (
                <p>No recent activity. Create a note to get started.</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedNotes.slice(0, 6).map((note) => (
                <div
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  className="group h-48 bg-card border border-default-200 dark:border-default-100/10 rounded-2xl p-6 flex flex-col cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg truncate flex-1 group-hover:text-blue-500 transition-colors pr-2">
                      {note.title || "Untitled"}
                    </h3>
                    {note.isFavorite && <Star size={14} className="text-amber-500 flex-shrink-0 mt-1" fill="currentColor" />}
                  </div>
                  <p className="text-sm text-default-400 line-clamp-3 leading-relaxed">
                    {note.content.replace(/<[^>]*>/g, ' ') || "No content"}
                  </p>

                  <div className="mt-auto pt-4 flex items-center justify-between text-xs text-default-300 font-mono">
                    <span>{formatDistanceToNow(new Date(note.updatedAt))} ago</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#FAFAFA] dark:bg-black relative overflow-hidden">
      <Toaster />
      <CommandMenu
        editor={editor}
        open={isCommandMenuOpen}
        onOpenChange={setIsCommandMenuOpen}
      />

      <Sidebar
        notes={notes}
        activeId={activeNoteId}
        onSelect={setActiveNoteId}
        onCreate={createNote}
        onDelete={deleteNote}
        onHome={() => { setActiveNoteId(null); setView("all"); }}
      />

      <main className="flex-1 flex flex-col h-full relative z-10 transition-all duration-500 min-w-0">

        <AnimatePresence>
          {activeNote && (
            <motion.header
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-6 right-8 left-auto z-50 flex items-center gap-4"
            >
              <div className="flex items-center gap-2 bg-white/80 dark:bg-[#111]/80 backdrop-blur-xl px-2 py-1.5 rounded-full border border-black/5 dark:border-white/10 shadow-sm custom-shadow">
                <button
                  onClick={() => toggleFavorite(activeNote.id)}
                  className={cn(
                    "p-1.5 rounded-full transition-colors hover:bg-default-100",
                    activeNote.isFavorite ? "text-amber-500" : "text-default-400 hover:text-amber-500"
                  )}
                >
                  <Star size={16} fill={activeNote.isFavorite ? "currentColor" : "none"} />
                </button>

                <div className="w-px h-4 bg-default-200" />

                <span className="text-[10px] uppercase font-bold text-default-400 tracking-widest flex items-center gap-2 px-2">
                  {savingStatus === "saving" ? (
                    <>SAVING <Spinner size="sm" classNames={{ wrapper: "w-2.5 h-2.5" }} /></>
                  ) : (
                    <>SAVED <CheckCircle2 size={12} className="text-emerald-500" /></>
                  )}
                </span>
                <div className="w-px h-4 bg-default-200" />

                <Tooltip content="Version History">
                  <button onClick={() => setDrawerOpen(true)} className="p-1.5 text-default-400 hover:text-foreground transition-colors hover:bg-default-100 rounded-full">
                    <History size={16} />
                  </button>
                </Tooltip>
                <button className="p-1.5 text-default-400 hover:text-foreground transition-colors hover:bg-default-100 rounded-full">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </motion.header>
          )}
        </AnimatePresence>

        <div className={cn("flex-grow overflow-y-auto w-full h-full custom-scrollbar", !activeNote && "flex flex-col")}>
          <AnimatePresence mode="wait">
            {activeNote ? (
              <motion.div
                key="editor"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="w-full flex justify-center pt-20 pb-40"
              >
                <div className="w-full max-w-[800px] px-8 sm:px-12">
                  <input
                    className="w-full bg-transparent text-5xl font-bold tracking-tight mb-8 outline-none placeholder:text-default-200 text-foreground/90 font-display"
                    placeholder="Untitled"
                    value={activeNote.title}
                    onChange={(e) => updateNote(activeNote.id, { title: e.target.value })}
                  />
                  <Editor
                    content={activeNote.content}
                    onChange={(html) => updateNote(activeNote.id, { content: html })}
                    onEditorReady={setEditor}
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
              >
                <Dashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Drawer isOpen={drawerOpen} onOpenChange={setDrawerOpen} backdrop="blur" size="md">
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader className="border-b border-default-100 px-6 py-4">
                <h2 className="text-lg font-bold">Version History</h2>
                <p className="text-xs text-default-400 font-normal">Snapshots of your progress</p>
              </DrawerHeader>
              <DrawerBody className="p-0 bg-default-50/50">
                <div className="overflow-y-auto h-full p-6 space-y-6">
                  {(!activeNote?.versions || activeNote.versions.length === 0) ? (
                    <div className="flex flex-col items-center justify-center h-full text-default-400 space-y-4">
                      <History size={32} className="opacity-20" />
                      <p className="text-sm">No history recorded yet.</p>
                      <Button size="sm" variant="flat" onPress={() => activeNote && saveVersion(activeNote.id)}>Save Version</Button>
                    </div>
                  ) : (
                    <div className="relative border-l border-default-300 ml-2 space-y-8 pl-8 py-2">
                      {activeNote?.versions.map((ver) => (
                        <div key={ver.id} className="relative group">
                          <div className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-white dark:bg-black border-2 border-default-300 group-hover:border-primary group-hover:scale-110 transition-all z-10" />

                          <div className="flex flex-col gap-2">
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-sm">{format(new Date(ver.timestamp), "MMM d, h:mm a")}</span>
                              <button
                                onClick={() => { restoreVersion(activeNote.id, ver); onClose(); }}
                                className="opacity-0 group-hover:opacity-100 text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-medium transition-all"
                              >
                                Restore
                              </button>
                            </div>
                            <div className="bg-background border border-default-200 rounded-lg p-3 text-xs text-default-500 shadow-sm max-h-24 overflow-hidden">
                              <div dangerouslySetInnerHTML={{ __html: ver.content }} className="opacity-70" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </DrawerBody>
            </>
          )}
        </DrawerContent>
      </Drawer>

    </div>
  );
}
