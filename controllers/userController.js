let users = require("../models/userModel");

exports.getUsers = (req, res) => {
    res.json(users);
};

exports.getUserById = (req, res) => {

    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
};

exports.createUser = (req, res) => {

    const { name, email } = req.body;

    // validation
    if (!name || !email) {
        return res.status(400).json({ message: "Name and email required" });
    }

    const newUser = {
        id: Date.now(),
        name,
        email
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

exports.updateUser = (req, res) => {

    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    res.json(user);
};

exports.deleteUser = (req, res) => {

    users = users.filter(u => u.id != req.params.id);

    res.json({ message: "User deleted" });
};