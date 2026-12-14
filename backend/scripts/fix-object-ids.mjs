// One-time data fix (December 2026).
//
// The id fields of some models (application.applicant, enrollment.user, ...) were
// declared with `type: Types.ObjectId`, which Mongoose 9 treats as Mixed. Ids were
// therefore saved exactly as the code passed them, and some were saved as text
// (e.g. every application's `applicant`). The models now use the ObjectId schema
// type, so queries look for real ObjectIds and would miss the text ones.
// This script turns those text ids back into ObjectIds.
//
// Usage, from backend/ (reads DB_URI from .env or the environment):
//   node scripts/fix-object-ids.mjs           -> only reports what it would change
//   node scripts/fix-object-ids.mjs --apply   -> changes the data
import mongoose from 'mongoose';
import { existsSync } from 'node:fs';

if (!process.env.DB_URI && existsSync('.env')) process.loadEnvFile('.env');
const uri = process.env.DB_URI;
if (!uri) {
  console.error('DB_URI is not set');
  process.exit(1);
}
const apply = process.argv.includes('--apply');

const FIELDS = {
  applications: ['job', 'applicant', 'company'],
  jobs: ['company'],
  enrollments: ['user', 'course'],
  cvs: ['user'],
  conversations: ['user'],
  chatmessages: ['conversation', 'user'],
};
const HEX_ID = /^[0-9a-fA-F]{24}$/;

await mongoose.connect(uri);
const db = mongoose.connection.db;
console.log(`Database: ${db.databaseName}  (${apply ? 'APPLY' : 'dry run, nothing is changed'})\n`);

let total = 0;
for (const [collection, fields] of Object.entries(FIELDS)) {
  const exists = await db.listCollections({ name: collection }).hasNext();
  if (!exists) continue;
  for (const field of fields) {
    const docs = await db
      .collection(collection)
      .find({ [field]: { $type: 'string' } }, { projection: { [field]: 1 } })
      .toArray();
    const fixable = docs.filter((d) => HEX_ID.test(d[field]));
    const broken = docs.length - fixable.length;
    if (docs.length === 0) continue;
    console.log(
      `${collection}.${field}: ${fixable.length} text id(s) to convert` +
        (broken ? `, ${broken} value(s) that are not ids (left as they are)` : ''),
    );
    total += fixable.length;
    if (apply && fixable.length) {
      const ops = fixable.map((d) => ({
        updateOne: {
          filter: { _id: d._id },
          update: { $set: { [field]: new mongoose.Types.ObjectId(d[field]) } },
        },
      }));
      try {
        const result = await db.collection(collection).bulkWrite(ops, { ordered: false });
        console.log(`  -> converted ${result.modifiedCount}`);
      } catch (error) {
        // e.g. the same person applied twice, once saved with a text id and once with
        // an ObjectId: the unique index refuses the duplicate. The rest is still converted.
        console.log(
          `  -> converted ${error.result?.modifiedCount ?? 0}, ${error.writeErrors?.length ?? '?'} skipped: ${error.message}`,
        );
      }
    }
  }
}

console.log(total === 0 ? '\nNothing to fix.' : `\n${total} id(s) ${apply ? 'converted' : 'would be converted'}.`);
await mongoose.disconnect();
