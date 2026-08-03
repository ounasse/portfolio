const Experience = require("../models/Experience");




// =======================
// GET ALL EXPERIENCES
// =======================

exports.getExperiences = async (req, res) => {

    try {


        const experiences = await Experience.find()
            .sort({

                current: -1,
                startDate: -1

            });



        res.json(experiences);



    } catch (error) {


        res.status(500).json({

            message: error.message

        });


    }

};









// =======================
// GET ONE EXPERIENCE
// =======================

exports.getExperience = async (req, res) => {

    try {


        const experience = await Experience.findById(

            req.params.id

        );




        if (!experience) {


            return res.status(404).json({

                message: "Experience introuvable"

            });


        }




        res.json(experience);




    } catch (error) {


        console.log(error);


        res.status(500).json({

            message: error.message

        });


    }

};









// =======================
// CREATE EXPERIENCE
// =======================

exports.createExperience = async (req, res) => {


    try {


        const experience = await Experience.create({


            titleFr: req.body.titleFr,

            titleEn: req.body.titleEn,



            companyFr: req.body.companyFr,

            companyEn: req.body.companyEn,



            descriptionFr: req.body.descriptionFr,

            descriptionEn: req.body.descriptionEn,



            location: req.body.location,



            startDate: req.body.startDate,



            endDate: req.body.current

                ?

                null

                :

                req.body.endDate,



            current: req.body.current,



            skills: req.body.skills || []



        });




        res.status(201).json(experience);




    } catch (error) {



        console.log(error);



        res.status(500).json({

            message:error.message

        });



    }


};









// =======================
// UPDATE EXPERIENCE
// =======================

exports.updateExperience = async (req, res) => {


    try {


        const experience = await Experience.findByIdAndUpdate(


            req.params.id,


            {


                titleFr: req.body.titleFr,

                titleEn: req.body.titleEn,



                companyFr: req.body.companyFr,

                companyEn: req.body.companyEn,



                descriptionFr: req.body.descriptionFr,

                descriptionEn: req.body.descriptionEn,



                location: req.body.location,



                startDate: req.body.startDate,



                endDate: req.body.current

                    ?

                    null

                    :

                    req.body.endDate,



                current: req.body.current,



                skills: req.body.skills || []



            },


            {


                new:true,

                runValidators:true


            }



        );






        if(!experience){


            return res.status(404).json({

                message:"Experience introuvable"

            });


        }






        res.json(experience);





    } catch(error) {



        console.log(error);



        res.status(500).json({

            message:error.message

        });



    }


};









// =======================
// DELETE EXPERIENCE
// =======================

exports.deleteExperience = async (req,res)=>{


    try{


        const experience = await Experience.findByIdAndDelete(

            req.params.id

        );




        if(!experience){


            return res.status(404).json({

                message:"Experience introuvable"

            });


        }





        res.json({


            message:"Experience supprimée avec succès"


        });





    }catch(error){



        console.log(error);



        res.status(500).json({

            message:error.message

        });



    }


};