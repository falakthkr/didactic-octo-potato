"use client";

import { Note } from "@/types";
import { Button, Input, ScrollShadow, Card, CardBody, User, Chip, Badge, Tooltip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { Plus, Search, Trash2, MoreVertical, FileText, ChevronRight, Calendar } from "lucide-react";
import { useMemo, useState } from "react";
import { formatDistanceToNow, isToday, isYesterday, isThisWeek, format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface NoteListProps {
    notes: Note[];
    activeId: string | null;
    onSelect: (id: string) => void;
    onCreate: () => void;
    onDelete: (id: string) => void;
}

export function NoteList({ notes, activeId, onSelect, onCreate, onDelete }: NoteListProps) {
    const [search, setSearch] = useState("");

    const filteredNotes = useMemo(() => {
        return notes
            .filter((n) => (n.title || "").toLowerCase().includes(search.toLowerCase()) || (n.content || "").toLowerCase().includes(search.toLowerCase()))
            .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }, [notes, search]);

    const groupedNotes = useMemo(() => {
        const groups: Record<string, Note[]> = {
            Today: [],
            Yesterday: [],
            "Previous 7 Days": [],
            Older: []
        };

        filteredNotes.forEach(note => {
            const date = new Date(note.updatedAt);
            if (isToday(date)) groups.Today.push(note);
            else if (isYesterday(date)) groups.Yesterday.push(note);
            else if (isThisWeek(date)) groups["Previous 7 Days"].push(note);
            else groups.Older.push(note);
        });

        return groups;
    }, [filteredNotes]);

    return (
        <div className="flex flex-col h-full bg-[#FAFAFA] dark:bg-[#0f0f0f] w-80 min-w-[320px] transition-all duration-300 border-r border-default-200/60">
            {/* Header */}
            <div className="px-5 pt-6 pb-2 space-y-5">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 select-none">
                        <div className="w-8 h-8 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shadow-lg shadow-default-500/20">
                            <span className="font-bold text-lg">B</span>
                        </div>
                        <h1 className="text-lg font-bold tracking-tight text-foreground">Bloq.</h1>
                    </div>
                    <Tooltip content="New Note" placement="bottom" closeDelay={0}>
                        <Button
                            isIconOnly
                            size="sm"
                            variant="flat"
                            className="bg-default-100 hover:bg-default-200 text-default-600 rounded-lg"
                            onPress={onCreate}
                        >
                            <Plus size={20} />
                        </Button>
                    </Tooltip>
                </div>
                <Input
                    placeholder="Search..."
                    startContent={<Search size={15} className="text-default-400" />}
                    size="sm"
                    variant="flat"
                    radius="lg"
                    classNames={{
                        input: "text-sm font-medium",
                        inputWrapper: "bg-white dark:bg-default-100 border border-default-200/50 shadow-sm hover:bg-default-50 transition-colors h-10"
                    }}
                    value={search}
                    onValueChange={setSearch}
                    isClearable
                    onClear={() => setSearch("")}
                />
            </div>

            {/* List */}
            <ScrollShadow className="flex-grow px-3 py-2">
                {filteredNotes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center mt-20 text-default-400 text-sm space-y-3 opacity-60">
                        <div className="w-16 h-16 rounded-full bg-default-100 flex items-center justify-center">
                            <Search size={24} />
                        </div>
                        <p className="font-medium">No notes found</p>
                    </div>
                ) : (
                    <div className="space-y-6 pb-4">
                        <AnimatePresence mode="popLayout">
                            {Object.entries(groupedNotes).map(([group, groupNotes]) => (
                                groupNotes.length > 0 && (
                                    <motion.div
                                        key={group}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                    >
                                        <h3 className="px-3 text-[11px] font-bold text-default-400 uppercase tracking-wider mb-2 select-none">{group}</h3>
                                        <div className="space-y-1">
                                            {groupNotes.map((note) => (
                                                <motion.div
                                                    key={note.id}
                                                    layoutId={note.id}
                                                    onClick={() => onSelect(note.id)}
                                                    className={cn(
                                                        "group relative flex flex-col gap-1 p-3 rounded-xl cursor-pointer transition-all duration-200 border",
                                                        activeId === note.id
                                                            ? "bg-white dark:bg-default-100 border-default-200 shadow-sm z-10"
                                                            : "bg-transparent border-transparent hover:bg-default-100/50 hover:border-default-200/30"
                                                    )}
                                                >
                                                    <div className="flex justify-between items-start gap-2">
                                                        <h4 className={cn(
                                                            "font-semibold text-[13px] truncate leading-tight flex-1",
                                                            activeId === note.id ? "text-foreground" : "text-default-700",
                                                            !note.title && "text-default-400 italic"
                                                        )}>
                                                            {note.title || "Untitled"}
                                                        </h4>
                                                        {activeId === note.id && (
                                                            <button
                                                                className="opacity-0 group-hover:opacity-100 transition-opacity text-default-400 hover:text-danger p-0.5"
                                                                onClick={(e) => { e.stopPropagation(); onDelete(note.id); }}
                                                            >
                                                                <Trash2 size={13} />
                                                            </button>
                                                        )}
                                                    </div>
                                                    <p className="text-[12px] text-default-400 line-clamp-2 h-8 leading-relaxed font-normal">
                                                        {note.content.replace(/<[^>]*>/g, ' ').trim() || "No additional text"}
                                                    </p>
                                                    <div className="flex items-center gap-1.5 mt-1">
                                                        <span className="text-[10px] text-default-300 font-medium">
                                                            {format(new Date(note.updatedAt), "h:mm a")}
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </ScrollShadow>

            {/* User Footer */}
            <div className="p-4 border-t border-default-200/60 bg-white/50 dark:bg-default-50/20 backdrop-blur-md">
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-default-100 transition-colors cursor-pointer group">
                    <User
                        name="Falak"
                        description="Pro Workspace"
                        avatarProps={{
                            src: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
                            size: "sm",
                            className: "rounded-lg"
                        }}
                        classNames={{
                            name: "text-xs font-bold text-default-900",
                            description: "text-[10px] text-default-400 uppercase tracking-wide font-bold"
                        }}
                    />
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-default-400">
                        <ChevronRight size={14} />
                    </div>
                </div>
            </div>
        </div>
    );
}
