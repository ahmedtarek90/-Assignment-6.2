const { app } = require("./app");
const { syncDb } = require("./models");

const PORT = process.env.PORT || 3000;

async function start() {
  await syncDb();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error(err);
  process.exit(1);
});


