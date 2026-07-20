const express = require("express");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");
const verificarFirebase = require("../middleware/auth");

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

router.post(
    "/",
    verificarFirebase,
    upload.single("image"),
    async (req, res) => {

           console.log("===== NOVA REQUISIÇÃO =====");
        console.log("aqui"+req.headers);
        console.log(req.body);
        console.log(req.file);


        try {

            const resultado = await new Promise((resolve, reject) => {

                const stream = cloudinary.uploader.upload_stream(
                    {
                        folder: `usuarios/${req.usuario.uid}`,
                        public_id: "perfil",
                        overwrite: true,
                        transformation:{
                             width: 500,
                            height: 500,
                            crop: "fill",
                            gravity: "face"

                        }
                    },
                    (error, result) => {

                        if (error) reject(error);
                        else resolve(result);

                    }
                );

                stream.end(req.file.buffer);

            });

            res.json({
            url: resultado.secure_url,
            public_id: resultado.public_id
        });
                } catch (e) {

            res.status(500).json({
                erro: e.message
            });

        }

    }
);

module.exports = router;