const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {

    getMessages,
    getMessage,
    sendMessage,
    markAsRead,
    deleteMessage

} = require("../controllers/contactController");


// ===== PUBLIC =====

// Envoyer un message
router.post("/", sendMessage);


// ===== ADMIN =====

// Liste des messages
router.get("/", auth, getMessages);

// Détails d'un message
router.get("/:id", auth, getMessage);

// Marquer comme lu
router.put("/:id/read", auth, markAsRead);

// Supprimer
router.delete("/:id", auth, deleteMessage);


module.exports = router;