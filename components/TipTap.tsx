'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import { Editor, type JSONContent } from '@tiptap/core';
import StarterKit from '@tiptap/starter-kit'
import TextAlign from '@tiptap/extension-text-align'

import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import TextStyle from '@tiptap/extension-text-style'
import Highlight from '@tiptap/extension-highlight'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'

import css from 'highlight.js/lib/languages/css'
import js from 'highlight.js/lib/languages/javascript'
import ts from 'highlight.js/lib/languages/typescript'
import html from 'highlight.js/lib/languages/xml'
import { all, createLowlight } from 'lowlight'

import { Color } from '@tiptap/extension-color'
import CharacterCount from '@tiptap/extension-character-count'
import FontFamily from '@tiptap/extension-font-family'

import Toolbar from './toolbar/Toolbar'
import { loadStoredDocument, saveStoredDocument } from '../lib/storage'

const lowlight = createLowlight(all)

lowlight.register('html', html)
lowlight.register('css', css)
lowlight.register('js', js)
lowlight.register('ts', ts)

import { FC, useEffect } from 'react'

const Footbar: FC<{ editor: Editor | null}> = ({ editor }) => {
  if (!editor) {
    return null
  }
  return <p className="wordCount">{editor.storage.characterCount.words()} Words</p>
}

const defaultContent = {
  type: "doc",
  content: [
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          text: "Hello World!"
        }
      ]
    }
  ]
}

const TipTap = () => {
    const editor = useEditor({
      content: defaultContent,
      immediatelyRender: false,
      extensions: [
        Document,
        Paragraph,
        Text,
        TextStyle,
        Color,
        CharacterCount,
        FontFamily,
        Highlight.configure({ multicolor: true }),
        StarterKit.configure({
          document: false,
          paragraph: false,
          text: false,
          codeBlock: false,
          history: {
            depth: 10,
          },
        }),
        TextAlign.configure({
          types: ['heading', 'paragraph']
        }),
        CodeBlockLowlight.configure({ lowlight }),
      ],
      injectCSS: false,

      onUpdate: ({ editor }) => {
        saveStoredDocument(editor.getJSON())
      }
    })

    useEffect(() => {
      if (!editor) {
        return
      }

      const saved = loadStoredDocument()
      if (saved) {
        editor.commands.setContent(saved as JSONContent)
      }
    }, [editor])

    return (
    <div className="editorShell">
      <Toolbar editor={editor} />
      <div className="editorBody">
        <EditorContent editor={editor} />
        <Footbar editor={editor}/>
      </div>
    </div>
    )
}

export default TipTap
