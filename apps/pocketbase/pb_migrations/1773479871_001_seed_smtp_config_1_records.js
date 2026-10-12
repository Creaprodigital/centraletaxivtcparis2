/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("smtp_config");

  const record0 = new Record(collection);
    record0.set("server", "smtp.hostinger.com");
    record0.set("port", 465);
    record0.set("email", "contact@centraletaxivtcparis.fr");
    record0.setPassword("Eayoub456789@@92");
    record0.set("from_name", "Centrale Taxi VTC Paris");
  try {
    app.save(record0);
  } catch (e) {
    if (e.message.includes("Value must be unique")) {
      console.log("Record with unique value already exists, skipping");
    } else {
      throw e;
    }
  }
}, (app) => {
  // Rollback: record IDs not known, manual cleanup needed
})