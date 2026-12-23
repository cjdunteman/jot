import { FC, useEffect, useState } from 'react'
import { Menu, MenuItem, MenuItems, MenuButton } from '@headlessui/react'
import { Editor } from '@tiptap/react'

const fonts = [
  { id: 1, name: 'Inter', value: 'Inter, Avenir, Helvetica, Arial, sans-serif', unavailable: false },
  { id: 2, name: 'Georgia', value: 'Georgia, serif', unavailable: false },
  { id: 3, name: 'Times New Roman', value: '"Times New Roman", Times, serif', unavailable: false },
  { id: 4, name: 'Courier New', value: '"Courier New", Courier, monospace', unavailable: false },
  { id: 5, name: 'Arial', value: 'Arial, Helvetica, sans-serif', unavailable: false },
]

const FontSelect: FC<{ editor: Editor | null}> = ({ editor }) => {
  const [selectedFont, setSelectedFont] = useState(fonts[0])

  useEffect(() => {
    if (!editor) {
      return
    }

    const syncFont = () => {
      const current = editor.getAttributes('textStyle').fontFamily as string | undefined
      const match = fonts.find((font) => font.value === current)
      if (match) {
        setSelectedFont(match)
      }
    }

    syncFont()
    editor.on('selectionUpdate', syncFont)
    editor.on('transaction', syncFont)
    return () => {
      editor.off('selectionUpdate', syncFont)
      editor.off('transaction', syncFont)
    }
  }, [editor])

  return (
    <Menu>
      <MenuButton type="button" className="ToolbarMenuButton" aria-label="Font family">
        {selectedFont.name} ▾
      </MenuButton>

      <MenuItems anchor="bottom" className="ToolbarMenu">
        {fonts.map((font) => (
          <MenuItem key={font.id} disabled={font.unavailable}>
            {({ active, disabled }) => (
              <button
                type="button"
                onClick={() => {
                  if (disabled || !editor) {
                    return
                  }
                  setSelectedFont(font)
                  const { from, to, empty } = editor.state.selection
                  const chain = editor.chain().focus()
                  if (empty) {
                    chain.selectAll()
                  }
                  chain.setFontFamily(font.value)
                  if (empty) {
                    chain.setTextSelection({ from, to })
                  }
                  chain.run()
                }}
                className={`ToolbarMenuItem ${
                  active ? 'is-active' : ''
                } ${disabled ? 'is-disabled' : ''}`}
              >
                {font.name}
              </button>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  )
}

export default FontSelect;
