import { FC, useState } from "react"
import { Menu, MenuItem, MenuItems, MenuButton } from '@headlessui/react'
import { Editor } from '@tiptap/react'
import { documentToMarkdown } from '../../lib/markdown'
import { downloadTextFile } from '../../lib/download'
import { saveStoredDocument } from '../../lib/storage'
  
  const FileMenu: FC<{ editor: Editor | null }> = ({ editor }) => {
    const [status, setStatus] = useState('')

    const saveDocument = () => {
      if (!editor) {
        return
      }
      const saved = saveStoredDocument(editor.getJSON())
      setStatus(saved ? 'Saved in this browser' : 'Could not save')
    }

    const saveAsMarkdown = () => {
      if (!editor) {
        return
      }
      downloadTextFile('jot.md', documentToMarkdown(editor.getJSON()), 'text/markdown;charset=utf-8')
      setStatus('Downloaded jot.md')
    }

    const exportHtml = () => {
      if (!editor) {
        return
      }
      downloadTextFile('jot.html', editor.getHTML(), 'text/html;charset=utf-8')
      setStatus('Downloaded jot.html')
    }

    return (
      <>
      <Menu>
        <MenuButton type="button" className="ToolbarMenuButton">File</MenuButton>
        <MenuItems transition anchor="bottom" className="ToolbarMenu">
          <MenuItem>
            <button type="button" className="ToolbarMenuItem" onClick={saveDocument}>
              Save
            </button>
          </MenuItem>
          <MenuItem>
            <button type="button" className="ToolbarMenuItem" onClick={saveAsMarkdown}>
              Save As
            </button>
          </MenuItem>
          <MenuItem>
            <button type="button" className="ToolbarMenuItem" onClick={exportHtml}>
              Export
            </button>
          </MenuItem>
        </MenuItems>
      </Menu>
      <span className="ToolbarStatus" role="status">{status}</span>
      </>
    )
  }

  export default FileMenu;
