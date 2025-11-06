'use client';

import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import CodeBlock from '@tiptap/extension-code-block';
import { Markdown } from 'tiptap-markdown';
import { Save, Eye, EyeOff, Upload, Download, Undo, Redo, Bold as BoldIcon, Italic as ItalicIcon, List, Quote, Code2, Heading as HeadingIcon, Link as LinkIcon } from 'lucide-react';

type LogsEditorProps = {
  storageKey: string; // 基于项目ID的键，例如 projectLogs:{id}
};

export default function LogsEditor({ storageKey }: LogsEditorProps) {
  const [showPreview, setShowPreview] = React.useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
      }),
      Placeholder.configure({ placeholder: '记录你的项目日志…（支持 Markdown 导入导出）' }),
      Markdown.configure({
        html: true,
        linkify: true,
        breaks: false,
        transformPastedText: true,
        transformCopiedText: true,
      }),
      Link.configure({ openOnClick: true }),
      CodeBlock,
    ],
    content: '',
    autofocus: false,
    immediatelyRender: false,
    onCreate: ({ editor }) => {
      try {
        const md = localStorage.getItem(storageKey);
        if (md) {
          editor.commands.setContent(md);
        }
      } catch {
        // ignore
      }
    },
  });

  const handleSave = React.useCallback(() => {
    if (!editor) return;
    const md = (editor.storage as any).markdown.getMarkdown();
    localStorage.setItem(storageKey, md);
  }, [editor, storageKey]);

  // 工具栏动作
  const applyLink = () => {
    const url = prompt('输入链接地址');
    if (!url || !editor) return;
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  const importMarkdown = () => {
    if (!editor) return;
    const md = prompt('粘贴要导入的 Markdown');
    if (!md) return;
    try {
      editor.commands.setContent(md);
    } catch {
      // ignore parse error
    }
  };

  const exportMarkdown = () => {
    if (!editor) return;
    const md = (editor.storage as any).markdown.getMarkdown();
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project-log.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
        <div className="flex items-center gap-1">
          <button
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className="p-2 rounded hover:bg-slate-100"
            title="加粗"
          >
            <BoldIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            className="p-2 rounded hover:bg-slate-100"
            title="斜体"
          >
            <ItalicIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
            className="p-2 rounded hover:bg-slate-100"
            title="标题"
          >
            <HeadingIcon className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className="p-2 rounded hover:bg-slate-100"
            title="无序列表"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
            className="p-2 rounded hover:bg-slate-100"
            title="引用"
          >
            <Quote className="h-4 w-4" />
          </button>
          <button
            onClick={() => editor?.chain().focus().toggleCode().run()}
            className="p-2 rounded hover:bg-slate-100"
            title="行内代码"
          >
            <Code2 className="h-4 w-4" />
          </button>
          <button onClick={applyLink} className="p-2 rounded hover:bg-slate-100" title="插入链接">
            <LinkIcon className="h-4 w-4" />
          </button>
          <div className="w-px h-5 bg-slate-200 mx-1" />
          <button onClick={() => editor?.chain().focus().undo().run()} className="p-2 rounded hover:bg-slate-100" title="撤销">
            <Undo className="h-4 w-4" />
          </button>
          <button onClick={() => editor?.chain().focus().redo().run()} className="p-2 rounded hover:bg-slate-100" title="重做">
            <Redo className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={importMarkdown} className="px-3 py-1.5 rounded border border-slate-200 hover:bg-slate-50 flex items-center gap-1" title="导入Markdown">
            <Upload className="h-4 w-4" /> 导入
          </button>
          <button onClick={exportMarkdown} className="px-3 py-1.5 rounded border border-slate-200 hover:bg-slate-50 flex items-center gap-1" title="导出Markdown">
            <Download className="h-4 w-4" /> 导出
          </button>
          <button onClick={() => setShowPreview(!showPreview)} className="px-3 py-1.5 rounded border border-slate-200 hover:bg-slate-50 flex items-center gap-1" title="预览切换">
            {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />} 预览
          </button>
          <button onClick={handleSave} className="px-3 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-700 flex items-center gap-1" title="保存">
            <Save className="h-4 w-4" /> 保存
          </button>
        </div>
      </div>
      <div className="p-4">
        {!showPreview ? (
          <div className="prose max-w-none">
            <EditorContent editor={editor} className="min-h-[240px]" />
          </div>
        ) : (
          <MarkdownPreview storageKey={storageKey} editor={editor} />
        )}
      </div>
    </div>
  );
}

function MarkdownPreview({ storageKey, editor }: { storageKey: string; editor: any }) {
  const [markdown, setMarkdown] = React.useState('');
  React.useEffect(() => {
    if (!editor) return;
    try {
      const md = editor.storage.markdown.getMarkdown();
      setMarkdown(md);
    } catch {
      setMarkdown('');
    }
  }, [editor, storageKey]);
  return (
    <pre className="whitespace-pre-wrap text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded p-3">{markdown}</pre>
  );
}


