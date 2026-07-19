//const admin = require("../config/firebase");
require ("../config/firebase")
const { getAuth } = require("firebase-admin/auth");

async function verificarFirebase(req, res, next) {
 console.log("olha")
    const header = req.headers.authorization;
    console.log("HEADER:", header);


    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não informado."
        });
    }

    const token = header.replace("Bearer ", "");

    try {

        const decoded = await getAuth().verifyIdToken(token);

        req.usuario = decoded;

        next();

    } catch (e) {

        return res.status(401).json({
            erro: "Token inválido."
        });

    }

}

module.exports = verificarFirebase;