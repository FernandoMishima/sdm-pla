const express = require('express');
const app = express();
app.use(express.json());

app.post('/usuarios', async (req, res) => {
  const user = req.body;
    // Aquí iría la lógica para guardar el usuario en la base de datos//
    await axios.post('http://localhost:4000/pedidos', { userId: usuario.id})
    res.send({message: 'Usuario criado com sucesso!', usuario});
  });

    app.listen(3000, () => {
      console.log('User Service rodando na porta 3000');
    });
