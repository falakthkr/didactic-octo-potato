"use client";

import { useNotes } from "@/hooks/useNotes";
import { Command } from "cmdk";
import { Search, Plus, Trash, FileText, Monitor, Check, List, Code } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface CommandMenuProps {
    editor?: any;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

export function CommandMenu({ editor, open: controlledOpen, onOpenChange }: CommandMenuProps) {
    const [internalOpen, setInternalOpen] = useState(false);
    const { notes, setActiveNoteId, createNote, deleteNote } = useNotes();
    const router = useRouter();

    const isControlled = typeof controlledOpen !== "undefined";
    const open = isControlled ? controlledOpen : internalOpen;
    const setOpen = isControlled && onOpenChange ? onOpenChange : setInternalOpen;

    useEffect(() => {
        const toggle = () => {
            if (isControlled && onOpenChange) {
                onOpenChange(!open);
            } else {
                setInternalOpen((p) => !p);
            }
        }

        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                toggle();
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, [isControlled, onOpenChange, open]);

    const runCommand = (command: () => void) => {
        setOpen(false);
        command();
    };

    if (!open) return null;

    return (
        <>
            <div
                cmdk-overlay=""
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 transition-opacity"
                onClick={() => setOpen(false)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                <Command
                    className="w-full max-w-[600px] bg-white dark:bg-[#111] rounded-xl shadow-2xl border border-default-200 dark:border-default-100/10 overflow-hidden pointer-events-auto"
                    loop
                >
                    <div className="flex items-center px-4 py-3 border-b border-default-100 dark:border-default-100/5">
                        <Search size={18} className="text-default-400 mr-3" />
                        <Command.Input
                            placeholder="Search notes or commands..."
                            className="w-full bg-transparent outline-none text-base placeholder:text-default-400 text-foreground"
                        />
                    </div>

                    <Command.List className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
                        <Command.Empty className="py-6 text-center text-sm text-default-400">
                            No results found.
                        </Command.Empty>

                        <Command.Group heading="Actions" className="text-xs font-bold text-default-400 px-2 py-1.5 mb-1 bg-transparent">
                            <Command.Item
                                onSelect={() => runCommand(() => { createNote(); })}
                                className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors"
                            >
                                <Plus size={16} />
                                <span>Create new note</span>
                            </Command.Item>
                        </Command.Group>

                        {editor && (
                            <Command.Group heading="Editor" className="text-xs font-bold text-default-400 px-2 py-1.5 mb-1 bg-transparent">
                                <Command.Item onSelect={() => runCommand(() => editor.chain().focus().toggleHeading({ level: 1 }).run())} className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors">
                                    <span className="font-bold">H1</span> <span>Heading 1</span>
                                </Command.Item>
                                <Command.Item onSelect={() => runCommand(() => editor.chain().focus().toggleHeading({ level: 2 }).run())} className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors">
                                    <span className="font-bold">H2</span> <span>Heading 2</span>
                                </Command.Item>
                                <Command.Item onSelect={() => runCommand(() => editor.chain().focus().toggleBulletList().run())} className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors">
                                    <List size={16} /> <span>Bullet List</span>
                                </Command.Item>
                                <Command.Item onSelect={() => runCommand(() => editor.chain().focus().toggleCodeBlock().run())} className="flex items-center gap-2 px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors">
                                    <Code size={16} /> <span>Code Block</span>
                                </Command.Item>
                            </Command.Group>
                        )}

                        <Command.Group heading="Notes" className="text-xs font-bold text-default-400 px-2 py-1.5 mb-1 bg-transparent">
                            {notes.map((note) => (
                                <Command.Item
                                    key={note.id}
                                    onSelect={() => runCommand(() => setActiveNoteId(note.id))}
                                    className="flex items-center justify-between px-3 py-2.5 text-sm rounded-lg hover:bg-default-100 dark:hover:bg-white/5 cursor-pointer text-foreground aria-selected:bg-default-100 dark:aria-selected:bg-white/5 transition-colors group"
                                >
                                    <div className="flex items-center gap-2 overflow-hidden">
                                        <FileText size={16} className="text-default-400" />
                                        <span className="truncate max-w-[300px]">{note.title || "Untitled Note"}</span>
                                    </div>
                                    <span className="text-xs text-default-400 opacity-0 group-hover:opacity-100 transition-opacity">Jump to</span>
                                </Command.Item>
                            ))}
                        </Command.Group>
                    </Command.List>

                    <div className="px-4 py-2 border-t border-default-100 dark:border-default-100/5 bg-default-50/50 dark:bg-black/20 flex justify-between items-center text-[10px] text-default-400">
                        <div className="flex gap-2">
                            <span>Active Search</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="bg-default-200/50 px-1 rounded">esc</span> to close
                            <span className="bg-default-200/50 px-1 rounded">↵</span> to select
                        </div>
                    </div>
                </Command>
            </div>
        </>
    );
}
