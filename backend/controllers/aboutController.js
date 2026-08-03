const About = require("../models/About");



// ================= GET ABOUT =================

exports.getAbout = async(req,res)=>{

    try{


        let about = await About.findOne();



        // إذا لم يوجد نخلق واحد فارغ

        if(!about){


            about = await About.create({

                email:"",
                phone:"",
                address:"",
                languages:"",

                facebook:"",
                instagram:"",
                twitter:"",
                linkedin:"",


                diplomaFr:"",
                diplomaEn:"",

                descriptionFr:"",
                descriptionEn:""

            });


        }



        res.status(200).json(about);



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// ================= UPDATE ABOUT =================

exports.updateAbout = async(req,res)=>{


    try{


        let about = await About.findOne();




        if(!about){


            about = new About();


        }





        // ================= CONTACT =================


        about.email = req.body.email || "";

        about.phone = req.body.phone || "";

        about.address = req.body.address || "";

        about.languages = req.body.languages || "";







        // ================= SOCIAL =================


        about.facebook = req.body.facebook || "";

        about.instagram = req.body.instagram || "";

        about.twitter = req.body.twitter || "";

        about.linkedin = req.body.linkedin || "";








        // ================= FR =================


        about.diplomaFr = req.body.diplomaFr || "";

        about.descriptionFr = req.body.descriptionFr || "";






        // ================= EN =================


        about.diplomaEn = req.body.diplomaEn || "";

        about.descriptionEn = req.body.descriptionEn || "";








        await about.save();






        res.status(200).json({

            message:"About modifié avec succès",

            about

        });






    }catch(error){


        console.error(error);


        res.status(500).json({

            message:error.message

        });


    }


};