const multer = require("multer");
const path = require("path");


const storage = multer.diskStorage({

    destination:(req,file,cb)=>{


        // ================= IMAGES =================

        if(
            file.fieldname === "image" ||
            file.fieldname === "imageFr" ||
            file.fieldname === "imageEn" ||
            file.fieldname === "images" ||
            file.fieldname === "photo"
        ){

            cb(
                null,
                "uploads/images"
            );

        }



        // ================= VIDEOS =================

        else if(
            file.fieldname === "video"
        ){

            cb(
                null,
                "uploads/videos"
            );

        }





        // ================= PDF =================

        else if(

            file.fieldname === "pdf" ||
            file.fieldname === "cv" ||
            file.fieldname === "cvFr" ||
            file.fieldname === "cvEn"

        ){

            cb(
                null,
                "uploads/pdf"
            );

        }





        // ================= ARTICLE FILES =================

        else if(

            file.fieldname === "file"

        ){

            cb(
                null,
                "uploads/files"
            );

        }




        else{


            cb(

                new Error(
                    "Type de fichier inconnu"
                ),

                null

            );


        }


    },





    filename:(req,file,cb)=>{


        const uniqueName =

        Date.now()

        +

        "-"

        +

        Math.round(
            Math.random()*1e9
        )

        +

        path.extname(
            file.originalname
        );



        cb(
            null,
            uniqueName
        );


    }


});







const upload = multer({


    storage,



    limits:{


        // 10 MB

        fileSize: 100 * 1024 * 1024


    },



    fileFilter:(req,file,cb)=>{


        const allowed = [

    // Images
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",

    // Videos
    "video/mp4",
    "video/webm",
    "video/ogg",
    "video/quicktime",
    "video/x-msvideo",

    // PDF
    "application/pdf",

    // Word
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    // TXT
    "text/plain"
];



        if(
            allowed.includes(
                file.mimetype
            )
        ){

            cb(
                null,
                true
            );

        }

        else{


            cb(

                new Error(
                    "Format fichier non autorisé"
                ),

                false

            );

        }


    }


});



module.exports = upload;