export interface NoteVersion {
    id: string;
    content: string; // HTML or JSON from Tiptap
    timestamp: string; // ISO string
}

export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
    isFavorite?: boolean;
    versions: NoteVersion[];
}
