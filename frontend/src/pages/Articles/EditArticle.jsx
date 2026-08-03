import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import API from "../../services/api";

import {
  EditorContent,
  useEditor,
} from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

import { Extension } from "@tiptap/core";

import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import { TextAlign } from "@tiptap/extension-text-align";

import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";

import "./EditArticle.css";

import toast from "react-hot-toast";

const FontSize = Extension.create({

    name:"fontSize",

    addGlobalAttributes(){

        return [

            {

                types:["textStyle"],

                attributes:{

                    fontSize:{

                        default:null,

                        parseHTML:element=>element.style.fontSize,

                        renderHTML:attributes=>{

                            if(!attributes.fontSize) return {};

                            return{

                                style:`font-size:${attributes.fontSize}`

                            };

                        }

                    }

                }

            }

        ];

    }

});

function EditArticle(){

const {id}=useParams();

const navigate=useNavigate();

const { t } = useTranslation();

const [titleFr,setTitleFr]=useState("");
const [titleEn,setTitleEn]=useState("");

const [contentFr,setContentFr]=useState("");
const [contentEn,setContentEn]=useState("");

const [mainImage,setMainImage]=useState(null);
const [oldImage,setOldImage]=useState("");

const editorOptions={

extensions:[

StarterKit,

Image,

TextStyle,

Color,

FontSize,

TextAlign.configure({

types:["heading","paragraph"]

}),

Table.configure({

resizable:true

}),

TableRow,

TableHeader,

TableCell

],

content:""

};

const editorFr=useEditor({

...editorOptions,

onUpdate({editor}){

setContentFr(editor.getHTML());

}

});

const editorEn=useEditor({

...editorOptions,

onUpdate({editor}){

setContentEn(editor.getHTML());

}

});

if(!editorFr || !editorEn){

return <h2>{t("common.loading")}</h2>;

}
useEffect(()=>{

    const getArticle = async()=>{

        try{

            const res = await API.get(`/articles/${id}`);

            setTitleFr(res.data.titleFr || "");
            setTitleEn(res.data.titleEn || "");

            setContentFr(res.data.contentFr || "");
            setContentEn(res.data.contentEn || "");
            setOldImage(res.data.image || "");

            editorFr.commands.setContent(res.data.contentFr || "");
            editorEn.commands.setContent(res.data.contentEn || "");
            

        }catch(error){

            console.log(error);

        }

    };

    if(editorFr && editorEn){

        getArticle();

    }

},[id,editorFr,editorEn]);



// Upload image داخل الـ Editor

const uploadImage = async(e,editor)=>{

    const file=e.target.files[0];

    if(!file) return;

    const data=new FormData();

    data.append("image",file);

    try{

        const res = await API.post(

            "/articles/upload-image",

            data,

            {

                headers:{

                    "Content-Type":"multipart/form-data"

                }

            }

        );

        editor
        .chain()
        .focus()
        .setImage({

            src:`${import.meta.env.VITE_API_URL}${res.data.url}`

        })
        .run();

    }catch(error){

        console.log(error);

    }

};



// TABLE

const addTable=(editor)=>{

    editor
    .chain()
    .focus()
    .insertTable({

        rows:3,
        cols:3,
        withHeaderRow:true

    })
    .run();

};

// const addRow=(editor)=>{

//     editor
//     .chain()
//     .focus()
//     .addRowAfter()
//     .run();

// };

// const addColumn=(editor)=>{

//     editor
//     .chain()
//     .focus()
//     .addColumnAfter()
//     .run();

// };

// const deleteTable=(editor)=>{

//     editor
//     .chain()
//     .focus()
//     .deleteTable()
//     .run();

// };
// // ================= ADD ROW =================

const addRow = (editor) => {

    editor
        .chain()
        .focus()
        .addRowAfter()
        .run();

};

// ================= DELETE ROW =================

const deleteRow = (editor) => {

    editor
        .chain()
        .focus()
        .deleteRow()
        .run();

};

// ================= ADD COLUMN =================

const addColumn = (editor) => {

    editor
        .chain()
        .focus()
        .addColumnAfter()
        .run();

};

// ================= DELETE COLUMN =================

const deleteColumn = (editor) => {

    editor
        .chain()
        .focus()
        .deleteColumn()
        .run();

};

// ================= DELETE TABLE =================

const deleteTable = (editor) => {

    editor
        .chain()
        .focus()
        .deleteTable()
        .run();

};
const submit = async (e) => {

    e.preventDefault();

    try {


        const formData = new FormData();


        formData.append(
            "titleFr",
            titleFr
        );


        formData.append(
            "contentFr",
            contentFr
        );


        formData.append(
            "titleEn",
            titleEn
        );


        formData.append(
            "contentEn",
            contentEn
        );



        if(mainImage){

            formData.append(
                "image",
                mainImage
            );

        }



        console.log("========== FORM DATA ==========");


        for(const item of formData.entries()){

            console.log(
                item[0],
                item[1]
            );

        }



        await API.put(

            `/articles/${id}`,

            formData,

            {

                headers:{

                    "Content-Type":
                    "multipart/form-data"

                }

            }

        );



        toast.success(
            t("articles.updated")
        );


        navigate(
            "/dashboard/articles"
        );


    }

    catch(error){


        console.log(error);


        toast.error(
            t("common.error")
        );


    }

};

return(

<div className="edit-article">

<h1>{t("articles.modify")}</h1>

<form onSubmit={submit}>

<h2>{t("articles.french")}</h2>

<input
    className="title-input"
    value={titleFr}
    placeholder={t("articles.titleFr")}
    onChange={(e) => setTitleFr(e.target.value)}
/>

<div className="toolbar">

<button
type="button"
onClick={()=>editorFr.chain().focus().toggleBold().run()}
>
B
</button>

<button
type="button"
onClick={()=>editorFr.chain().focus().toggleItalic().run()}
>
I
</button>

<input
type="color"
onChange={(e)=>
editorFr
.chain()
.focus()
.setColor(e.target.value)
.run()
}
/>

<select
onChange={(e)=>
editorFr
.chain()
.focus()
.setMark("textStyle",{
fontSize:e.target.value
})
.run()
}
>

<option value="12px">12</option>
<option value="16px">16</option>
<option value="24px">24</option>
<option value="32px">32</option>

</select>

<button
type="button"
onClick={()=>addTable(editorFr)}
>
📋 {t("articles.table")}
</button>

<button
type="button"
onClick={()=>addRow(editorFr)}
>
➕ {t("articles.addRow")}
</button>

<button
type="button"
onClick={()=>deleteRow(editorFr)}
>
➖ {t("articles.deleteRow")}
</button>

<button
type="button"
onClick={()=>addColumn(editorFr)}
>
➕ {t("articles.addColumn")}
</button>

<button
type="button"
onClick={()=>deleteColumn(editorFr)}
>
➖ {t("articles.deleteColumn")}
</button>

<button
type="button"
onClick={()=>deleteTable(editorFr)}
>
❌ {t("articles.deleteTable")}
</button>

<label className="image-btn">

🖼 {t("articles.imageFr")}

<input
hidden
type="file"
accept="image/*"
onChange={(e)=>uploadImage(e,editorFr)}
/>

</label>

</div>

<div className="editor-box">

<EditorContent editor={editorFr}/>

</div>
<h2>{t("articles.english")}</h2>

<input
    className="title-input"
    value={titleEn}
    placeholder={t("articles.titleEn")}
    onChange={(e) => setTitleEn(e.target.value)}
/>

<div className="toolbar">

<button
type="button"
onClick={()=>editorEn.chain().focus().toggleBold().run()}
>
B
</button>

<button
type="button"
onClick={()=>editorEn.chain().focus().toggleItalic().run()}
>
I
</button>

<input
type="color"
onChange={(e)=>
editorEn
.chain()
.focus()
.setColor(e.target.value)
.run()
}
/>

<select
onChange={(e)=>
editorEn
.chain()
.focus()
.setMark("textStyle",{
fontSize:e.target.value
})
.run()
}
>

<option value="12px">12</option>
<option value="16px">16</option>
<option value="24px">24</option>
<option value="32px">32</option>

</select>

<button
type="button"
onClick={()=>addTable(editorEn)}
>
📋 {t("articles.table")}
</button>

<button
type="button"
onClick={()=>addRow(editorEn)}
>
➕ {t("articles.addRow")}
</button>

<button
type="button"
onClick={()=>deleteRow(editorEn)}
>
➖ {t("articles.deleteRow")}
</button>

<button
type="button"
onClick={()=>addColumn(editorEn)}
>
➕ {t("articles.addColumn")}
</button>

<button
type="button"
onClick={()=>deleteColumn(editorEn)}
>
➖ {t("articles.deleteColumn")}
</button>

<button
type="button"
onClick={()=>deleteTable(editorEn)}
>
❌ {t("articles.deleteTable")}
</button>

<label className="image-btn">

🖼 {t("articles.imageEn")}

<input
hidden
type="file"
accept="image/*"
onChange={(e)=>uploadImage(e,editorEn)}
/>

</label>

</div>

<div className="editor-box">

<EditorContent editor={editorEn}/>

</div>

<h3>{t("articles.mainImage")}</h3>
{
oldImage && (

<div className="old-image-preview">

<img

src={
`http://localhost:5000${oldImage}`
}

alt="old article"

/>

</div>

)
}

<input

type="file"

accept="image/*"

onChange={(e)=>{

    setMainImage(
        e.target.files[0]
    );

}}

/>

<button
className="save-btn"
type="submit"
>

{t("articles.edit")}

</button>

</form>

</div>

);

}

export default EditArticle;