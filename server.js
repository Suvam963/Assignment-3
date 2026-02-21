const express = require("express");
const app = express();

app.use(express.json());

let users = []; // temporary storage

app.get('/', (req, res) => {
    res.send('Server is working!');
});
//ADD DATA
app.post("/add", (req, res) => {
    const { name, age, city } = req.body;

const newUser = {
        id: Date.now(),
        name,
        age,
        city
    };

users.push(newUser);

    res.json({
        message: "User added successfully",
        data: newUser
    });
});
//VIEW DATA
app.get("/view", (req, res) => {
    res.json(users);
});
//SEARCH DATA
app.get("/search", (req, res) => {
    const name = req.query.name;
    const result = users.filter(user =>
        user.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json(result);
});
//FILTER DATA (city)
app.get("/filter", (req, res) => {
    const city = req.query.city;
    const result = users.filter(user =>
        user.city.toLowerCase() === city.toLowerCase()
    );

    res.json(result);
});
//DELETE DATA
app.delete("/delete/:id", (req, res) => {
const id = Number(req.params.id);

    users = users.filter(user => user.id !== id);

    res.json({
        message: "User deleted successfully"
    });
});
app.listen(4000, () => {
    console.log("Server running on port 4000");
});