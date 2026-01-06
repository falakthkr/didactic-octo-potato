"use client";

import { useRef, useEffect } from "react";
import { Note } from "@/types";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { Plus, Trash2, Search, Settings, MoreHorizontal } from "lucide-react";
import { Avatar, Tooltip } from "@heroui/react";

interface SidebarProps {
    notes: Note[];
    activeId: string | null;
    onSelect: (id: string) => void;
    onCreate: () => void;
    onDelete: (id: string) => void;
    onHome?: () => void;
    className?: string;
}

export function Sidebar({ notes, activeId, onSelect, onCreate, onDelete, onHome, className }: SidebarProps) {
    return (
        <aside className={cn("hidden md:flex flex-col w-[260px] h-[calc(100vh-32px)] m-4 rounded-3xl bg-white/80 dark:bg-[#121212]/80 backdrop-blur-2xl border border-white/20 dark:border-white/5 shadow-2xl z-40 overflow-hidden relative", className)}>

            <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer" onClick={onHome}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-900 to-gray-700 dark:from-white dark:to-gray-400 shadow-md flex items-center justify-center">
                        <div className="w-3 h-3 bg-white dark:bg-black rounded-sm transform rotate-45" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">Bloq</span>
                </div>
                <button onClick={onCreate} className="w-8 h-8 rounded-full hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center transition-colors text-default-500 hover:text-foreground">
                    <Plus size={18} />
                </button>
            </div>

            <div className="px-3 py-2 flex flex-col gap-0.5 mb-2">
                <div
                    onClick={onHome}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg bg-black/5 dark:bg-white/10 text-foreground font-medium text-sm cursor-pointer hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
                >
                    <Search size={16} />
                    <span>All Notes</span>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-default-500 transition-colors text-sm cursor-pointer">
                    <Settings size={16} />
                    <span>Settings</span>
                </div>
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-default-200 to-transparent mx-4 opacity-50" />

            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1 no-scrollbar">
                <p className="px-3 text-[10px] font-bold text-default-400 uppercase tracking-wider mb-2">Recent</p>
                {notes.map((note) => (
                    <motion.div
                        layoutId={note.id}
                        key={note.id}
                        onClick={() => onSelect(note.id)}
                        className={cn(
                            "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-300",
                            activeId === note.id
                                ? "bg-white dark:bg-[#1E1E1E] shadow-lg shadow-black/5 dark:shadow-black/20 scale-[1.02] z-10"
                                : "hover:bg-black/5 dark:hover:bg-white/5 hover:scale-[1.01]"
                        )}
                    >
                        <div className={cn(
                            "w-1.5 h-1.5 rounded-full transition-colors",
                            activeId === note.id ? "bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" : "bg-default-300"
                        )} />

                        <div className="flex flex-col min-w-0 flex-1">
                            <span className={cn(
                                "text-sm font-medium truncate transition-colors",
                                activeId === note.id ? "text-foreground" : "text-default-600"
                            )}>
                                {note.title || "Untitled"}
                            </span>
                            <span className="text-[10px] text-default-400 truncate">
                                {format(new Date(note.updatedAt), "MMM d")} • {note.content.replace(/<[^>]*>/g, ' ').slice(0, 15)}
                            </span>
                        </div>

                        <button
                            className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 hover:text-red-500 text-default-400 rounded-md transition-all"
                            onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}
                        >
                            <Trash2 size={13} />
                        </button>
                    </motion.div>
                ))}

                {notes.length === 0 && (
                    <div className="px-6 py-8 text-center">
                        <p className="text-xs text-default-400">No notes yet. <br /> Press ⌘K to start.</p>
                    </div>
                )}
            </div>

            <div className="p-4 mt-auto border-t border-default-100 dark:border-white/5 bg-white/50 dark:bg-black/20 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <Avatar src="https://i.pravatar.cc/150?u=a042581f4e29026024d" size="sm" isBordered className="w-8 h-8" />
                    <div className="flex flex-col">
                        <span className="text-xs font-bold">Falak</span>
                        <span className="text-[10px] text-default-400">Pro Plan</span>
                    </div>
                    <MoreHorizontal className="ml-auto text-default-400" size={16} />
                </div>
            </div>
        </aside>
    );
}
