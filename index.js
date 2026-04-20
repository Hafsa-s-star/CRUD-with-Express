const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In-memory array data store
let data = [
    { id: 1, name: 'Item 1', description: 'This is the first item' },
    { id: 2, name: 'Item 2', description: 'This is the second item' }
];

// CREATE
app.post('/api/items', (req, res) => {
    const { name, description } = req.body;
    
    if (!name) {
        return res.status(400).json({ error: 'Name is required' });
    }

    const newItem = {
        id: data.length > 0 ? data[data.length - 1].id + 1 : 1,
        name,
        description: description || ''
    };
    
    data.push(newItem);
    res.status(201).json(newItem);
});

// READ (All)
app.get('/api/items', (req, res) => {
    res.json(data);
});

// READ (Single by ID)
app.get('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const item = data.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).json({ error: 'Item not found' });
    }
    
    res.json(item);
});

// UPDATE (Edit)
app.put('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description } = req.body;
    
    const index = data.findIndex(i => i.id === id);
    
    if (index === -1) {
        return res.status(404).json({ error: 'Item not found' });
    }
    
    // Update the item properties but keep the same ID
    data[index] = {
        ...data[index],
        name: name !== undefined ? name : data[index].name,
        description: description !== undefined ? description : data[index].description
    };
    
    res.json(data[index]);
});

// DELETE
app.delete('/api/items/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(i => i.id === id);
    
    if (index === -1) {
        return res.status(404).json({ error: 'Item not found' });
    }
    
    const deletedItem = data.splice(index, 1);
    res.json({ message: 'Item deleted successfully', deleted: deletedItem[0] });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
