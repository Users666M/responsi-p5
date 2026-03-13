const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const DATA_FILE = './data/mahasiswa.json';

// memastikan file data ada
if (!fs.existsSync('./data')) fs.mkdirSync('./data');
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

const getMahasiswa = () => JSON.parse(fs.readFileSync(DATA_FILE));
const saveMahasiswa = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// read data
app.get('/api/mahasiswa', (req, res) => res.json(getMahasiswa()));

// Tambah data
app.post('/api/mahasiswa', (req, res) => {
    const data = getMahasiswa();
    data.push({ id: Date.now(), ...req.body });
    saveMahasiswa(data);
    res.json({ message: "Sukes Tambah" });
});

// Ubah data
app.put('/api/mahasiswa/:id', (req, res) => {
    let data = getMahasiswa();
    const index = data.findIndex(m => m.id == req.params.id);
    if (index !== -1) {
        data[index] = { id: data[index].id, ...req.body };
        saveMahasiswa(data);
        res.json({ message: "Sukses Update" });
    }
});

// Hapus data
app.delete('/api/mahasiswa/:id', (req, res) => {
    let data = getMahasiswa();
    data = data.filter(m => m.id != req.params.id);
    saveMahasiswa(data);
    res.json({ message: "Sukses Hapus" });
});

app.listen(3000, () => console.log('Server running di http://localhost:3000'));