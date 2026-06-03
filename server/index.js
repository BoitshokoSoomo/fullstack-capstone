const natural = require("natural");
const app = require("./app");

const port = process.env.PORT || 5000;

app.listen(port, () => {
  const stemmerName = natural.PorterStemmer.name || "PorterStemmer";
  console.log(`GiftLink API listening on port ${port} with ${stemmerName}`);
});
