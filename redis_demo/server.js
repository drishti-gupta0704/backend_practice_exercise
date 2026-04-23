
const express = require("express");
const redisClient = require("./redisClient");

const app = express();
const PORT = 4000;


const getUserFromDB = (id) => {
  console.log("📀 Fetching from DB...");
  return { id, name: "Drishti", age: 21 };
};


app.get("/user/:id", async (req, res) => {
  const id = req.params.id;

  try {

    const cachedData = await redisClient.get(`user:${id}`);
    if (cachedData) {
      console.log("From Redis");
      return res.json(JSON.parse(cachedData));
    }


    const user = getUserFromDB(id);
    await redisClient.setEx(`user:${id}`, 60, JSON.stringify(user));
    console.log(" Saved in Redis");
    res.json(user);

  } 
  catch (err) {
    res.status(500).json({ error: "Error occurred" });
  }
});

app.listen(PORT, () => {
  console.log(" Server running on port 4000");
});