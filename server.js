const app = require("./index"); // import your Vercel-ready app

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Local server running on http://localhost:${PORT}`);
});
