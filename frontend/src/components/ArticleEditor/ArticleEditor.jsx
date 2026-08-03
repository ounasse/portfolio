import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";

import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";

import { Extension } from "@tiptap/core";

import "./ArticleEditor.css";

const FontSize = Extension.create({
  name: "fontSize",

  addGlobalAttributes() {
    return [
      {
        types: ["textStyle"],

        attributes: {
          fontSize: {
            default: null,

            parseHTML: (element) => element.style.fontSize,

            renderHTML: (attributes) => {
              if (!attributes.fontSize) {
                return {};
              }

              return {
                style: `font-size:${attributes.fontSize}`,
              };
            },
          },
        },
      },
    ];
  },
});

function ArticleEditor({ content, setContent }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      FontSize,
      Image,

      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),

      Table.configure({
        resizable: true,
      }),

      TableRow,
      TableHeader,
      TableCell,
    ],

    content: content || "",

    onUpdate({ editor }) {
      setContent(editor.getHTML());
    },
  });

  if (!editor) return null;

  const addTable = () => {
    editor
      .chain()
      .focus()
      .insertTable({
        rows: 3,
        cols: 3,
        withHeaderRow: true,
      })
      .run();
  };

  const uploadImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      editor
        .chain()
        .focus()
        .setImage({
          src: reader.result,
        })
        .run();
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="editor-box">
      <div className="toolbar">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          B
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          I
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          U
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          H2
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
        >
          ⬅
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
        >
          ↔
        </button>

        <button
          type="button"
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
        >
          ➡
        </button>

        <input
          type="color"
          onChange={(e) =>
            editor.chain().focus().setColor(e.target.value).run()
          }
        />

        <select
          onChange={(e) =>
            editor
              .chain()
              .focus()
              .setMark("textStyle", {
                fontSize: e.target.value,
              })
              .run()
          }
        >
          <option value="12px">12px</option>
          <option value="16px">16px</option>
          <option value="20px">20px</option>
          <option value="24px">24px</option>
          <option value="32px">32px</option>
        </select>

        <button type="button" onClick={addTable}>
          📊 Tableau
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().addRowAfter().run()
          }
        >
          ➕ {t("articles.addRow")}
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().addColumnAfter().run()
          }
        >
          ➕ {t("articles.addColumn")}
        </button>

        <button
          type="button"
          onClick={() =>
            editor.chain().focus().deleteTable().run()
          }
        >
          ❌ {t("articles.deleteTable")}au
        </button>

        <label className="image-upload">
          🖼 {t("articles.uploadImage")}

          <input
            hidden
            type="file"
            accept="image/*"
            onChange={uploadImage}
          />
        </label>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

export default ArticleEditor;