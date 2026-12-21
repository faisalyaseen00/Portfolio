// Sets the admin panel password: npm run admin:password
// Only a salted PBKDF2-SHA256 hash is saved, in public/admin/lock.json. Commit that file to apply it.
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { writeFileSync } from "node:fs";
import { createInterface } from "node:readline";

const file = new URL("../public/admin/lock.json", import.meta.url);
const iterations = 600_000;

async function readPasswords() {
  // Piped input (used by scripts): first line is the password, second the confirmation.
  if (!process.stdin.isTTY) {
    let data = "";
    for await (const chunk of process.stdin) data += chunk;
    const [first = "", second = ""] = data.split(/\r?\n/);
    return [first, second];
  }
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const write = rl._writeToOutput.bind(rl);
  rl.on("SIGINT", () => {
    process.stdout.write("\nCancelled. Nothing was changed.\n");
    process.exit(130);
  });
  const ask = (question) =>
    new Promise((resolve) => {
      rl.question(question, (answer) => {
        rl._writeToOutput = write;
        process.stdout.write("\n");
        resolve(answer);
      });
      // Hide what is typed; keep the prompt visible when readline redraws the line.
      rl._writeToOutput = (s) => {
        if (s.startsWith(question)) process.stdout.write(question);
      };
    });
  const first = await ask("New admin password: ");
  const second = await ask("Type it again: ");
  rl.close();
  return [first, second];
}

const [password, confirm] = await readPasswords();
if (password.length < 6) {
  console.error("Use at least 6 characters. Nothing was changed.");
  process.exit(1);
}
if (password !== confirm) {
  console.error("The two passwords don't match. Nothing was changed.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = pbkdf2Sync(password.normalize("NFC"), salt, iterations, 32, "sha256");
writeFileSync(
  file,
  JSON.stringify({ algorithm: "PBKDF2-SHA256", iterations, salt: salt.toString("base64"), hash: hash.toString("base64") }, null, 2) + "\n",
);
if (password.length < 10) console.warn("Note: short passwords are easy to guess. Saving still needs your GitHub token.");
console.log("Admin password set. Commit public/admin/lock.json to use it on the live site.");
