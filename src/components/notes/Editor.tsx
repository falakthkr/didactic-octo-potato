"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { EditorToolbar } from './EditorToolbar';
import { useEffect } from 'react';
import { Spinner } from "@heroui/react";

interface EditorProps {
    content: string;
    onChange: (html: string) => void;
    readOnly?: boolean;
    onEditorReady?: (editor: any) => void;
}

export function Editor({ content, onChange, readOnly = false, onEditorReady }: EditorProps) {
    const editor = useEditor({
        extensions: [
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3]
                }
            }),
            Placeholder.configure({
                placeholder: "Press '/' for commands...",
                emptyEditorClass: 'is-editor-empty before:text-default-300 before:content-[attr(data-placeholder)] before:pointer-events-none before:h-0 before:float-left',
            }),
        ],
        content: content,
        editable: !readOnly,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-lg prose-slate dark:prose-invert max-w-none focus:outline-none min-h-[500px] leading-relaxed tracking-wide text-foreground/90 selection:bg-primary/20 selection:text-primary-foreground',
            },
        },
        immediatelyRender: false,
    });

    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            const currentContent = editor.getHTML();
            if (content !== currentContent && Math.abs(currentContent.length - content.length) > 5) {
                editor.commands.setContent(content);
            }
        }
    }, [content, editor]);

    useEffect(() => {
        if (editor) {
            editor.setEditable(!readOnly);
            if (onEditorReady) onEditorReady(editor);
        }
    }, [readOnly, editor, onEditorReady]);

    if (!editor) {
        return (
            <div className="w-full h-[400px] flex items-center justify-center">
                <Spinner color="default" size="lg" />
            </div>
        );
    }

    return (
        <div className="relative w-full group">
            {!readOnly && (
                <div className="sticky top-0 z-50 flex justify-center pointer-events-none mb-8 pt-4">
                    <div className="bg-white/90 dark:bg-black/80 backdrop-blur-md shadow-2xl border border-black/5 dark:border-white/10 rounded-full px-4 py-1.5 transition-all duration-300 opacity-0 -translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 focus-within:opacity-100 focus-within:translate-y-0 pointer-events-auto transform scale-95 group-hover:scale-100">
                        <EditorToolbar editor={editor} />
                    </div>
                </div>
            )}

            <div className="w-full max-w-[750px] mx-auto pb-[30vh]">
                <EditorContent editor={editor} />
            </div>
        </div>
    );
}
