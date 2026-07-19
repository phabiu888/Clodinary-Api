async function verificarFirebase(req, res, next) {

    const header = req.headers.authorization;

    

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({
            erro: "Token não informado."
        });
    }

    const token = header.split("Bearer ")[1];

    try {

        const decoded = await admin.auth().verifyIdToken(token);

        req.usuario = decoded;

        next();

    } catch (e) {

        return res.status(401).json({
            erro: "Token inválido."
        });

    }

}