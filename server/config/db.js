const fs = require("fs");
const path = require("path");
const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
const dbName = process.env.MONGODB_DB || "giftlink";
const localStorePath = path.join(__dirname, "..", "..", "artifacts", "local-db.json");

let client;
let database;

async function connectToDatabase() {
  if (process.env.USE_LOCAL_STORE === "true") {
    return createLocalDatabase();
  }

  if (database) {
    return database;
  }

  client = new MongoClient(uri);
  await client.connect();
  database = client.db(dbName);
  return database;
}

async function closeDatabaseConnection() {
  if (client) {
    await client.close();
    client = undefined;
    database = undefined;
  }
}

module.exports = {
  connectToDatabase,
  closeDatabaseConnection
};

function createLocalDatabase() {
  return {
    collection(name) {
      return createLocalCollection(name);
    }
  };
}

function createLocalCollection(name) {
  return {
    async deleteMany() {
      const store = readStore();
      store[name] = [];
      writeStore(store);
      return { deletedCount: 0 };
    },

    async insertMany(documents) {
      const store = readStore();
      const docs = documents.map((document) => ({
        _id: new ObjectId().toString(),
        ...document
      }));
      store[name] = [...(store[name] || []), ...docs];
      writeStore(store);
      return {
        insertedCount: docs.length,
        insertedIds: Object.fromEntries(docs.map((doc, index) => [index, doc._id]))
      };
    },

    async insertOne(document) {
      const store = readStore();
      const doc = { _id: new ObjectId().toString(), ...document };
      store[name] = [...(store[name] || []), doc];
      writeStore(store);
      return { insertedId: doc._id };
    },

    find(filter = {}) {
      const docs = (readStore()[name] || []).filter((doc) => matchesFilter(doc, filter));
      return {
        sort(sortSpec = {}) {
          const sorted = [...docs].sort((a, b) => compareBySort(a, b, sortSpec));
          return { toArray: async () => sorted };
        },
        toArray: async () => docs
      };
    },

    async findOne(filter = {}) {
      return (readStore()[name] || []).find((doc) => matchesFilter(doc, filter)) || null;
    },

    async findOneAndUpdate(filter = {}, update = {}) {
      const store = readStore();
      const docs = store[name] || [];
      const index = docs.findIndex((doc) => matchesFilter(doc, filter));

      if (index === -1) {
        return { value: null };
      }

      const next = { ...docs[index] };
      if (update.$push) {
        for (const [field, value] of Object.entries(update.$push)) {
          next[field] = [...(next[field] || []), value];
        }
      }
      if (update.$set) {
        Object.assign(next, update.$set);
      }

      docs[index] = next;
      store[name] = docs;
      writeStore(store);
      return { value: next };
    }
  };
}

function readStore() {
  if (!fs.existsSync(localStorePath)) {
    return {};
  }

  return JSON.parse(fs.readFileSync(localStorePath, "utf8"));
}

function writeStore(store) {
  fs.mkdirSync(path.dirname(localStorePath), { recursive: true });
  fs.writeFileSync(localStorePath, JSON.stringify(store, null, 2));
}

function matchesFilter(document, filter) {
  return Object.entries(filter).every(([field, expected]) => {
    if (field === "$or") {
      return expected.some((condition) => matchesFilter(document, condition));
    }

    const actual = document[field];
    if (expected && typeof expected === "object" && expected.$regex !== undefined) {
      return new RegExp(expected.$regex, expected.$options || "").test(String(actual || ""));
    }

    if (field === "_id") {
      return String(actual) === String(expected);
    }

    return actual === expected;
  });
}

function compareBySort(a, b, sortSpec) {
  const [[field, direction = 1] = []] = Object.entries(sortSpec);
  if (!field) {
    return 0;
  }

  const left = a[field] || "";
  const right = b[field] || "";
  return String(left).localeCompare(String(right)) * direction;
}
