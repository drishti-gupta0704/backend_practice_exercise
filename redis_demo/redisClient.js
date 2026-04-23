
const redis = require("redis");

const client = redis.createClient;

client.on("error", (err)=>{
    console.error("redis error",err);
});

(async () => {
  await client.connect();
  console.log(" Redis connected");
})();

module.exports = client;