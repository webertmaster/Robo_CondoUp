const { onDocumentCreated } = require("firebase-functions/v2/firestore");
const admin = require("firebase-admin");
admin.initializeApp();

// Robô (V2) que escuta o banco de dados e dispara notificações
exports.enviarNotificacao = onDocumentCreated("notificacoes/{docId}", async (event) => {
    // Pega os dados do documento que acabou de ser criado
    const dados = event.data.data();

    // Novo formato exigido pelo Firebase moderno
    const mensagem = {
        notification: {
            title: dados.titulo || "Novo Aviso da Portaria",
            body: dados.mensagem || "Você tem uma nova atualização no aplicativo.",
        },
        topic: "geral" // O tópico agora vem aqui dentro do pacote
    };

    try {
        // Comando atualizado de envio
        const response = await admin.messaging().send(mensagem);
        console.log("Notificação disparada com sucesso:", response);
        return null;
    } catch (error) {
        console.error("Erro ao disparar notificação:", error);
        return null;
    }
});