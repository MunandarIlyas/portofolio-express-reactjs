const express = require('express');
const Kontak = require('./models/kontak');
const sequelize = require('./db');

const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Public

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});


// CREATE
app.post('/kontak', async (req, res) => {
  try {
    const data = await Kontak.create(req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
app.get('/kontak', async (req, res) => {
  try {
    const data = await Kontak.findAll();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE / PUT
app.put('/kontak/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const kontak = await Kontak.findByPk(id);

    if (!kontak) {
      return res.status(404).json({ error: 'Data tidak ditemukan' });
    }

    await kontak.update(req.body);
    res.json({ message: 'Data berhasil diupdate', data: kontak });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
app.delete('/kontak/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const kontak = await Kontak.findByPk(id);

    if (!kontak) {
      return res.status(404).json({ error: 'Data tidak ditemukan' });
    }

    await kontak.destroy();
    res.json({ message: 'Data berhasil dihapus' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


(async () => {
  try {
    await sequelize.sync(); // auto create table if not exist
    console.log('DB Sync success');

    app.listen(3000, () =>
      console.log('Server running on http://localhost:3000')
    );
  } catch (err) {
    console.error('DB connection error:', err);
  }
})();
