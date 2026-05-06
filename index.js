const express = require('express');
const app = express();
const recuperacionRoutes = require('./src/routes/productoRoutes');

app.use(express.json());
app.use('/recuperaciones', recuperacionRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', mensaje: 'Servicio funcionando correctamente' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});