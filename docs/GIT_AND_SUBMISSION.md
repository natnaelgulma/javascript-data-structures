# Git / GitHub / npm submission guide

## 0. Personalization
Your name, email and GitHub username (`natnaelgulma`) are already filled in `package.json`, `LICENSE` and `README.md`.

## 1. Create the Git history (automatic)
```bash
git config --global user.name  "Natnael Gulma Biratu"
git config --global user.email "natnaelgulma254@gmail.com"
bash scripts/setup-git.sh
```
This makes 11 meaningful commits (package setup, Stack, Queue, LinkedList, index, examples, tests, verification, README, docs). Prefer doing it by hand? Run the same `git add ... && git commit -m "..."` steps listed inside `scripts/setup-git.sh`.

## 2. Create the GitHub repository and push
1. On github.com click **New repository**. Name: `javascript-data-structures`. Visibility: **Public**. Do NOT add README/.gitignore/license (they already exist).
2. Then:
```bash
git remote add origin https://github.com/natnaelgulma/javascript-data-structures.git
git push -u origin main
```
3. Submit the public URL: `https://github.com/natnaelgulma/javascript-data-structures`

## 3. Prove the package works in another project
```bash
npm run verify
```
Or manually: `npm pack`, create a new folder, `npm init -y && npm pkg set type=module`, `npm install ../javascript-data-structures/js-data-structures-lib-1.0.0.tgz`, then import `{ Stack, Queue, LinkedList }` from `'js-data-structures-lib'`.

## 4. Optional: publish to npm
```bash
npm login
npm publish        # if the name is taken, rename "name" in package.json
```

## Final checklist
- [ ] `npm test` and `npm run verify` pass
- [ ] Public GitHub repo with commits pushed
- [ ] README, docs/architecture.md, examples, LICENSE, .gitignore visible on GitHub
- [ ] You can explain every file (see docs/DEMO_SCRIPT.md)
