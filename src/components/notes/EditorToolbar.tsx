"use client";

import { Editor } from '@tiptap/react';
import { Bold, Italic, Code, Heading1, Heading2, List, ListOrdered, Quote } from 'lucide-react';
import { cn } from "@/lib/utils";

interface EditorToolbarProps {
    editor: Editor;
    isBubble?: boolean;
}

export function EditorToolbar({ editor, isBubble = false }: EditorToolbarProps) {
    if (!editor) return null;

    const chain = () => editor.chain().focus() as any;

    const Button = ({ onClick, isActive, icon: Icon, label }: any) => (
        <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); onClick(); }}
            className={cn(
                "p-1.5 rounded-full transition-all hover:bg-white/20 active:scale-95",
                isActive ? "bg-white/20 text-blue-400" : "text-current opacity-70 hover:opacity-100"
            )}
            aria-label={label}
            title={label}
        >
            <Icon size={isBubble ? 14 : 16} strokeWidth={2.5} />
        </button>
    );

    return (
        <div className={cn("flex items-center gap-1", isBubble ? "" : "p-2 bg-background border border-default-200 rounded-lg shadow-sm")}>
            <Button
                onClick={() => chain().toggleBold().run()}
                isActive={editor.isActive('bold')}
                icon={Bold}
                label="Bold"
            />
            <Button
                onClick={() => chain().toggleItalic().run()}
                isActive={editor.isActive('italic')}
                icon={Italic}
                label="Italic"
            />
            <Button
                onClick={() => chain().toggleCode().run()}
                isActive={editor.isActive('code')}
                icon={Code}
                label="Code"
            />

            {!isBubble && <div className="w-px h-4 bg-white/20 mx-1" />}

            <Button
                onClick={() => chain().toggleHeading({ level: 1 }).run()}
                isActive={editor.isActive('heading', { level: 1 })}
                icon={Heading1}
                label="H1"
            />
            <Button
                onClick={() => chain().toggleHeading({ level: 2 }).run()}
                isActive={editor.isActive('heading', { level: 2 })}
                icon={Heading2}
                label="H2"
            />

            {!isBubble && <div className="w-px h-4 bg-white/20 mx-1" />}

            <Button
                onClick={() => chain().toggleBulletList().run()}
                isActive={editor.isActive('bulletList')}
                icon={List}
                label="Bullet List"
            />
            <Button
                onClick={() => chain().toggleBlockquote().run()}
                isActive={editor.isActive('blockquote')}
                icon={Quote}
                label="Quote"
            />
        </div>
    );
}
