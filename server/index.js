// Depende de express, cors, mysql2, dotenv -> Instale-os!
import 'dotenv/config'
import express from 'express'
import cors from 'cors'

async function addUser(request, response){
    response.status(200).json({ mensagem: "Tudo bem :)" });
}
async function editUser(request, response) {
    response.status(200).json({ mensagem: "Tudo bem :)" });
}
async function removeUser(request, response) {
    response.status(200).json({ mensagem: "Tudo bem :)" });
}
async function loadUsers(request, response) {
    response.status(200).json({ mensagem: "Tudo bem :)" });
}

const app = express();
app.use(express.json());
app.use(cors()); // Cross-origin Resource Sharing (Compartilhamento de Recursos Entre Origens, corresponde ao XSS (Cross site scripting))

app.get('/api/users', loadUsers);
app.post('/api/users', addUser);
app.put('/api/users/:id', editUser);
app.delete('/api/users/:id', removeUser);

const port = process.env.PORT || 4000;
app.listen(port, () => `Rodando em http://localhost:${port}`);