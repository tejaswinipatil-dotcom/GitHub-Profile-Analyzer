const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());

app.get("/api/github/:username", async (req, res) => {

const username = req.params.username;

try {

const user = await axios.get(
`https://api.github.com/users/${username}`
);

const repos = await axios.get(
`https://api.github.com/users/${username}/repos`
);

const languages = {};

repos.data.forEach(repo => {

if(repo.language){

languages[repo.language] =
(languages[repo.language] || 0) + 1;

}

});
res.json({
user:user.data,
repos:repos.data,

languages:languages
});

} catch (error) {

res.status(404).json({
message:"User not found"
});

}

});

app.listen(5000,()=>{

console.log("Server running");

});