'use client'

import { FC } from 'react'
import { Editor } from '@tiptap/react';

import {
    StrikethroughIcon,
    TextAlignLeftIcon,
    TextAlignCenterIcon,
    TextAlignRightIcon,
    FontBoldIcon,
    FontItalicIcon,
  } from '@radix-ui/react-icons';

  import FontSelect from './FontSelect'
  import FileMenu from './FileMenu'

const Toolbar: FC<{ editor: Editor | null}> = ({ editor }) => {
    if (!editor) {
      return null
    }
  
    return (
      <div className="ToolbarRoot" role="toolbar" aria-label="Formatting options">
        <div className="ToolbarInner">
          <div className="ToolbarGroup" role="group" aria-label="Text style">
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleBold().run()}
              disabled={
                !editor.can()
                  .chain()
                  .focus()
                  .toggleBold()
                  .run()
              }
              className={editor.isActive('bold') ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}
              aria-pressed={editor.isActive('bold')}
              aria-label="Bold"
              title="Bold">
              <FontBoldIcon />
            </button>
            <button 
              type="button"
              onClick={() => editor.chain().focus().toggleItalic().run()}
              disabled={
                !editor.can()
                  .chain()
                  .focus()
                  .toggleItalic()
                  .run()
              }
              className={editor.isActive('italic') ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}
              aria-pressed={editor.isActive('italic')}
              aria-label="Italic"
              title="Italic">
              <FontItalicIcon />
            </button>
            <button
              type="button"
              onClick={() => editor.chain().focus().toggleStrike().run()}
              disabled={
                !editor.can()
                  .chain()
                  .focus()
                  .toggleStrike()
                  .run()
              }
              className={editor.isActive('strike') ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}
              aria-pressed={editor.isActive('strike')}
              aria-label="Strike through"
              title="Strike through"
            >
              <StrikethroughIcon />
            </button>
          </div>
      <div className="ToolbarSeparator" role="separator" aria-orientation="vertical" />
      <div className="ToolbarGroup" role="group" aria-label="Text alignment">
        <button 
          type="button"
          aria-label="Left aligned"
          title="Left aligned"
          aria-pressed={editor.isActive({ textAlign: 'left' })}
          onClick={() => editor.chain().focus().setTextAlign('left').run()} className={editor.isActive({ textAlign: 'left' }) ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}>
            <TextAlignLeftIcon />
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('center').run()} className={editor.isActive({ textAlign: 'center' }) ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}
          aria-pressed={editor.isActive({ textAlign: 'center' })}
          aria-label="Center aligned"
          title="Center aligned">
          <TextAlignCenterIcon />
        </button>
        <button 
          type="button"
          onClick={() => editor.chain().focus().setTextAlign('right').run()} className={editor.isActive({ textAlign: 'right' }) ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'}
          aria-pressed={editor.isActive({ textAlign: 'right' })}
          aria-label="Right aligned"
          title="Right aligned">
          <TextAlignRightIcon />
        </button>
      </div>
      <div className="ToolbarSeparator" role="separator" aria-orientation="vertical" />
      <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={editor.isActive('codeBlock') ? 'is-active ToolbarToggleItem' : 'ToolbarToggleItem'} aria-pressed={editor.isActive('codeBlock')} aria-label="Code block" title="Code block">
        Code
      </button>
      <FontSelect editor={ editor }/>
      <FileMenu editor={ editor }/>
      </div>
    </div>
    )
  }

  export default Toolbar;
