import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";


import API from "../../services/api";

import {
    EditorContent,
    useEditor
} from "@tiptap/react";


import StarterKit from "@tiptap/starter-kit";

import Image from "@tiptap/extension-image";

import { Extension } from "@tiptap/core";

import { TextStyle } from "@tiptap/extension-text-style";

import { Color } from "@tiptap/extension-color";

import { TextAlign } from "@tiptap/extension-text-align";


import {
    Table,
    TableRow,
    TableCell,
    TableHeader
} from "@tiptap/extension-table";


import toast from "react-hot-toast";

import "./AddArticle.css";




// ================= FONT SIZE =================


const FontSize = Extension.create({

    name:"fontSize",


    addGlobalAttributes(){


        return [

            {

                types:["textStyle"],


                attributes:{


                    fontSize:{


                        default:null,


                        parseHTML: element =>
                            element.style.fontSize,



                        renderHTML: attributes=>{


                            if(!attributes.fontSize)

                                return {};



                            return {

                                style:
                                `font-size:${attributes.fontSize}`

                            };


                        }


                    }


                }


            }


        ];


    }


});








// ================= IMAGE RESIZE =================


const ImageResize = Image.extend({


    addAttributes(){


        return {


            ...this.parent?.(),


            width:{


                default:"400px",



                renderHTML: attributes=>{


                    return {


                        width:attributes.width

                    };


                }


            },


            height:{


                default:"auto",


                renderHTML:attributes=>{


                    return {


                        height:attributes.height

                    };


                }


            }


        };


    }


});









function AddArticle(){


const navigate = useNavigate();


// const {t}=useTranslation();
// const navigate = useNavigate();

const { t, i18n } = useTranslation();

const isFR = i18n.language.startsWith("fr");




// ================= STATES =================



const [titleFr,setTitleFr]=useState("");

const [titleEn,setTitleEn]=useState("");



const [imageFr,setImageFr]=useState(null);

const [imageEn,setImageEn]=useState(null);



const [file,setFile]=useState(null);


const [link,setLink]=useState("");









// ================= EDITOR EXTENSIONS =================



const extensions=[


    StarterKit,


    ImageResize,


    TextStyle,


    Color,


    FontSize,


    TextAlign.configure({

        types:[

            "heading",

            "paragraph"

        ]

    }),



    Table.configure({

        resizable:true

    }),



    TableRow,


    TableHeader,


    TableCell



];









// ================= EDITORS =================



const editorFr = useEditor({

    extensions,

    content:""

});





const editorEn = useEditor({

    extensions,

    content:""

});








if(!editorFr || !editorEn){


    return (

        <h2>

            {t("common.loading")}

        </h2>

    );


}









// ================= UPLOAD IMAGE INSIDE EDITOR =================



const uploadEditorImage = async(e,editor)=>{


    const img=e.target.files[0];


    if(!img)

        return;




    const form=new FormData();



    form.append(

        "image",

        img

    );




    try{


        const res = await API.post(

            "/articles/upload-image",

            form

        );




        editor.chain()

        .focus()

        .setImage({

            src:

            `${import.meta.env.VITE_API_URL}${res.data.url}`,

            width:"400px",

            height:"auto"

        })

        .run();




    }catch(error){


        console.log(error);


        toast.error(

            t("common.error")

        );


    }


};








// ================= TABLE FUNCTIONS =================



const addTable=(editor)=>{


    editor.chain()

    .focus()

    .insertTable({

        rows:3,

        cols:3,

        withHeaderRow:true

    })

    .run();


};





const addRow=(editor)=>{


    editor.chain()

    .focus()

    .addRowAfter()

    .run();


};






const deleteRow=(editor)=>{


    editor.chain()

    .focus()

    .deleteRow()

    .run();


};






const addColumn=(editor)=>{


    editor.chain()

    .focus()

    .addColumnAfter()

    .run();


};






const deleteColumn=(editor)=>{


    editor.chain()

    .focus()

    .deleteColumn()

    .run();


};






const deleteTable=(editor)=>{


    editor.chain()

    .focus()

    .deleteTable()

    .run();


};
// ================= SAVE ARTICLE =================


const submit = async(e)=>{


    e.preventDefault();


    try{


        const formData = new FormData();



        formData.append(
            "titleFr",
            titleFr
        );


        formData.append(
            "titleEn",
            titleEn
        );



        formData.append(
            "contentFr",
            editorFr.getHTML()
        );



        formData.append(
            "contentEn",
            editorEn.getHTML()
        );





        // MAIN IMAGE FR

        if(imageFr){

            formData.append(
                "imageFr",
                imageFr
            );

        }




        // MAIN IMAGE EN

        if(imageEn){

            formData.append(
                "imageEn",
                imageEn
            );

        }




        // EXTERNAL LINK

        if(link.trim() !== ""){


            formData.append(
                "link",
                link
            );

        }






        // PDF WORD TXT

        if(file){


            formData.append(
                "file",
                file
            );


        }







        await API.post(

            "/articles",

            formData

        );





        toast.success(

            t("articles.added")

        );



        navigate(

            "/dashboard/articles"

        );




    }catch(error){


        console.log(error);


        toast.error(

            error.response?.data?.message ||

            t("common.error")

        );


    }


};









// ================= TOOLBAR =================



const Toolbar = ({editor})=>{


    if(!editor)

        return null;



    return (

        <div className="toolbar">





            <button

            type="button"

            onClick={()=>


                editor.chain()

                .focus()

                .toggleBold()

                .run()


            }

            >

                B

            </button>







            <button

            type="button"

            onClick={()=>


                editor.chain()

                .focus()

                .toggleItalic()

                .run()


            }

            >

                I

            </button>








            <input

            type="color"


            onChange={(e)=>


                editor.chain()

                .focus()

                .setColor(

                    e.target.value

                )

                .run()


            }

            />









            <select


            onChange={(e)=>


                editor.chain()

                .focus()

                .setMark(

                    "textStyle",

                    {

                        fontSize:e.target.value

                    }

                )

                .run()


            }


            >

                <option value="12px">
                    12px
                </option>


                <option value="16px">
                    16px
                </option>


                <option value="24px">
                    24px
                </option>


                <option value="32px">
                    32px
                </option>


            </select>









            <button

            type="button"

            onClick={()=>


                editor.chain()

                .focus()

                .setTextAlign("left")

                .run()


            }

            >

                ⬅

            </button>








            <button

            type="button"

            onClick={()=>


                editor.chain()

                .focus()

                .setTextAlign("center")

                .run()


            }

            >

                ↔

            </button>








            <button

            type="button"

            onClick={()=>


                editor.chain()

                .focus()

                .setTextAlign("right")

                .run()


            }

            >

                ➡

            </button>









            <button

            type="button"

            onClick={()=>addTable(editor)}

            >

                📋 {t("articles.table")}

            </button>







            <button

            type="button"

            onClick={()=>addRow(editor)}

            >

                ➕ {t("articles.addRow")}

            </button>








            <button

            type="button"

            onClick={()=>deleteRow(editor)}

            >

                ➖ {t("articles.deleteRow")}

            </button>








            <button

            type="button"

            onClick={()=>addColumn(editor)}

            >

                ➕ {t("articles.addColumn")}

            </button>








            <button

            type="button"

            onClick={()=>deleteColumn(editor)}

            >

                ➖ {t("articles.deleteColumn")}

            </button>








            <button

            type="button"

            onClick={()=>deleteTable(editor)}

            >

                ❌ {t("articles.deleteTable")}

            </button>









            <label className="image-btn">


                🖼 {t("articles.uploadImage")}


                <input

                hidden

                type="file"

                accept="image/*"

                onChange={(e)=>

                    uploadEditorImage(

                        e,

                        editor

                    )

                }


                />


            </label>






        </div>

    );


};
return (

<div className="add-article">


<h1>

{t("articles.add")}

</h1>





<form onSubmit={submit}>


{/* ================= TITLES ================= */}


<input

type="text"

placeholder={t("articles.titleFr")}

value={titleFr}

onChange={(e)=>

setTitleFr(e.target.value)

}

required

/>






<input

type="text"

placeholder={t("articles.titleEn")}

value={titleEn}

onChange={(e)=>

setTitleEn(e.target.value)

}

required

/>







{/* ================= MAIN IMAGE FR ================= */}



<label>

{t("articles.imageFr")}

</label>



<input

type="file"

accept="image/*"

onChange={(e)=>

setImageFr(e.target.files[0])

}

/>







{/* ================= MAIN IMAGE EN ================= */}



<label>

{t("articles.imageEn")}

</label>



<input

type="file"

accept="image/*"

onChange={(e)=>

setImageEn(e.target.files[0])

}

/>









{/* ================= LINK ================= */}



<label>

🔗 {t("articles.articleLink")}

</label>




<input

type="text"

placeholder="https://linkedin.com/..."

value={link}

onChange={(e)=>

setLink(e.target.value)

}

/>









{/* ================= FILE ================= */}



<label>

{t("articles.file")}

</label>



<input

type="file"

accept=".pdf,.doc,.docx,.txt"

onChange={(e)=>

setFile(e.target.files[0])

}

/>









{/* ================= FRENCH EDITOR ================= */}



<h2>

{t("articles.french")}

</h2>





<Toolbar

editor={editorFr}

/>





<div className="editor-box">


<EditorContent

editor={editorFr}

/>


</div>









{/* ================= ENGLISH EDITOR ================= */}



<h2>

{t("articles.english")}

</h2>






<Toolbar

editor={editorEn}

/>





<div className="editor-box">


<EditorContent

editor={editorEn}

/>


</div>











<button

className="save-btn"

type="submit"

>


{t("common.save")}


</button>






</form>



</div>

);


}



export default AddArticle;