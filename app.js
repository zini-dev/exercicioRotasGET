const express = require("express")
const app = express();
const PORT = 8000;



app.get("/calculadora", (req, res) => {

    try {
        const {operacao} = req.query; // Operação matemática (Requisição)
        const { numUm, numDois } = req.query;
        let result = 0;

        if (numUm == undefined || numUm == "" || isNaN(numUm) || numDois == undefined || numDois == "" || isNaN(numDois)) {
            return res.status(400).send("Dado Inválido")
        }

        switch (operacao) {
            case "soma":
                result = parseFloat(numUm) + parseFloat(numDois);
                break;

            case "subtracao":
                result = parseFloat(numUm) - parseFloat(numDois);
                break;

            case "multiplicacao":
                result = parseFloat(numUm) * parseFloat(numDois);
                break;

            case "divisao":
                result = parseFloat(numUm) / parseFloat(numDois);
                break;

            default:
                return res.status(400).send("Dado inválido")

        }

        return res.status(200).send(`O resultado da operação é: ${result}`);

        
    } catch (error) {
        console.error(error);
        res.status(500).send("Erro interno no servidor");
    }


});



app.listen(PORT, () => {
    console.log(`Servidor está rodando em http://localhost:${PORT}`)
})