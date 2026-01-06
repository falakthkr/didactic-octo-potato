"use client";

import { useState, useEffect, useCallback } from "react";
import { Note, NoteVersion } from "@/types";

const STORAGE_KEY = "collaborative-notes-data";

export function useNotes() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setNotes(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse notes", e);
            }
        }
        setIsReady(true);
    }, []);

    useEffect(() => {
        if (!isReady) return;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }, [notes, isReady]);

    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY && e.newValue) {
                setNotes(JSON.parse(e.newValue));
            }
        };
        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const createNote = useCallback(() => {
        const newNote: Note = {
            id: crypto.randomUUID(),
            title: "Untitled Note",
            content: "<p>Start typing...</p>",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            versions: [],
        };
        setNotes((prev) => [newNote, ...prev]);
        setActiveNoteId(newNote.id);
        return newNote.id;
    }, []);

    const updateNote = useCallback((id: string, updates: Partial<Pick<Note, "title" | "content">>) => {
        setNotes((prev) =>
            prev.map((note) => {
                if (note.id === id) {
                    return { ...note, ...updates, updatedAt: new Date().toISOString() };
                }
                return note;
            })
        );
    }, []);

    const saveVersion = useCallback((id: string) => {
        setNotes((prev) =>
            prev.map((note) => {
                if (note.id === id) {
                    const newVersion: NoteVersion = {
                        id: crypto.randomUUID(),
                        content: note.content,
                        timestamp: new Date().toISOString(),
                    };
                    return { ...note, versions: [newVersion, ...note.versions] };
                }
                return note;
            })
        );
    }, []);

    const restoreVersion = useCallback((noteId: string, version: NoteVersion) => {
        setNotes((prev) =>
            prev.map((note) => {
                if (note.id === noteId) {
                    return {
                        ...note,
                        content: version.content,
                        updatedAt: new Date().toISOString(),
                    };
                }
                return note;
            })
        );
    }, []);

    const deleteNote = useCallback((id: string) => {
        setNotes((prev) => prev.filter((n) => n.id !== id));
        if (activeNoteId === id) setActiveNoteId(null);
    }, [activeNoteId]);

    const toggleFavorite = useCallback((id: string) => {
        setNotes((prev) => prev.map(n => n.id === id ? { ...n, isFavorite: !n.isFavorite } : n));
    }, []);

    const createTemplate = useCallback((title: string, content: string) => {
        const newNote: Note = {
            id: crypto.randomUUID(),
            title: title,
            content: content,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            versions: [],
        };
        setNotes((prev) => [newNote, ...prev]);
        setActiveNoteId(newNote.id);
    }, []);

    return {
        notes,
        activeNoteId,
        setActiveNoteId,
        createNote,
        updateNote,
        deleteNote,
        saveVersion,
        restoreVersion,
        isReady,
        toggleFavorite,
        createTemplate
    };
}
