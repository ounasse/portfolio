const Profile = require("../models/Profile");



// ==========================
// GET PROFILE
// ==========================

exports.getProfile = async(req,res)=>{

    try{

        const profile = await Profile.findOne();


        if(!profile){

            return res.status(404).json({

                message:"Profile not found"

            });

        }


        res.json(profile);



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }

};





// ==========================
// CREATE PROFILE
// ==========================

exports.createProfile = async(req,res)=>{


    try{


        const data = {

            ...req.body

        };





        // PHOTO UPLOAD

        if(req.files?.photo){


            data.photo =

            "/uploads/images/" +

            req.files.photo[0].filename;


        }





        // CV UPLOAD

        if(req.files?.cv){


            data.cv =

            "/uploads/pdf/" +

            req.files.cv[0].filename;


        }






        // LANGUAGES

        if(typeof data.languages === "string"){


            data.languages =

            data.languages

            .split(",")

            .map(item=>item.trim());


        }






        const profile = await Profile.create(data);




        res.status(201).json(profile);




    }catch(error){



        res.status(500).json({

            message:error.message

        });


    }


};







// ==========================
// UPDATE PROFILE
// ==========================


exports.updateProfile = async(req,res)=>{


try{


    const data = {

        ...req.body

    };






    // UPDATE PHOTO

    if(req.files?.photo){


        data.photo =

        "/uploads/images/" +

        req.files.photo[0].filename;


    }







    // UPDATE CV


    if(req.files?.cv){


        data.cv =

        "/uploads/pdf/" +

        req.files.cv[0].filename;


    }






    // LANGUAGES


    if(typeof data.languages === "string"){


        data.languages =

        data.languages

        .split(",")

        .map(item=>item.trim());


    }







    let profile = await Profile.findOne();





    if(!profile){


        profile = await Profile.create(data);



    }else{



        profile = await Profile.findOneAndUpdate(

            {},

            data,

            {

                new:true

            }

        );


    }







    res.json({

        message:"Profile updated successfully",

        profile

    });





}catch(error){


    res.status(500).json({

        message:error.message

    });


}



};