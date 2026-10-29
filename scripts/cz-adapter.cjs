// Three prompts: type, subject, description. Output matches the commitlint rules.
const TYPES = [
  { name: "feat      A new feature", value: "feat" },
  { name: "fix       A bug fix", value: "fix" },
  { name: "refactor  Code change that is neither a fix nor a feature", value: "refactor" },
  { name: "test      Adding or fixing tests", value: "test" },
  { name: "docs      Documentation only", value: "docs" },
  { name: "style     Formatting only, no code change", value: "style" },
  { name: "chore     Tooling and housekeeping", value: "chore" },
  { name: "ci        CI configuration", value: "ci" },
  { name: "build     Build system or dependencies", value: "build" },
  { name: "perf      Performance improvement", value: "perf" },
];

// commitlint's default body rule limits line length, so wrap long lines
const wrap = (text, width = 90) =>
  text
    .split("\n")
    .map((line) => line.replace(new RegExp(`(.{1,${width}})(\\s+|$)`, "g"), "$1\n").trimEnd())
    .join("\n");

module.exports = {
  prompter(cz, commit) {
    cz.prompt([
      {
        type: "list",
        name: "type",
        message: "Select the type of change:",
        choices: TYPES,
      },
      {
        type: "input",
        name: "subject",
        message: "Short description (lowercase, no full stop):",
        validate: (input) => {
          const s = input.trim();
          if (!s) return "A description is required";
          if (/^[A-Z]/.test(s)) return "Start with a lowercase letter";
          if (s.endsWith(".")) return "Do not end with a full stop";
          if (s.length > 80) return "Keep it under 80 characters";
          return true;
        },
      },
      {
        type: "input",
        name: "body",
        message: "Longer description (optional, press Enter to skip):",
      },
    ]).then(({ type, subject, body }) => {
      const head = `${type}: ${subject.trim()}`;
      const text = body.trim();
      commit(text ? `${head}\n\n${wrap(text)}` : head);
    });
  },
};
