// Build a self-contained macOS installer. Its only inputs are the repository
// skill and license. Keep personal settings and the Claude package out of it.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..', '..')
const source = join(root, 'plugins', 'yes-chef', 'skills', 'yes-chef')

export function exportChatGPT(folder) {
  const skill = readFileSync(join(source, 'SKILL.md'), 'utf8')
  const metadata = readFileSync(join(source, 'agents', 'openai.yaml'), 'utf8')
  const refs = ['ambition', 'validation', 'orchestration'].map(n => 'references/' + n + '.md')
  const license = readFileSync(join(root, 'LICENSE'), 'utf8').trim().split('\n').map(line => '# ' + line).join('\n')
  const writeLiteral = (file, value) => {
    // Quote the delimiter so shell fragments in examples stay literal.
    let end = 'YES_CHEF_EOF'
    while (value.split('\n').includes(end)) end += '_'
    return `cat > "$stage/${file}" <<'${end}'\n${value.trimEnd()}\n${end}`
  }
  const installer = `#!/bin/sh
# Yes Chef for ChatGPT desktop and Codex. No downloads or global instruction changes.
${license}
set -eu
umask 077
: "\${HOME:?Missing home directory}"
parent="$HOME/.agents/skills"
target="$parent/yes-chef"
legacy="\${CODEX_HOME:-$HOME/.codex}/skills/yes-chef"
if [ -e "$legacy" ] || [ -L "$legacy" ]; then
  echo "A Codex copy already exists at $legacy. Left both locations untouched." >&2
  exit 1
fi
stage=$(mktemp -d "\${TMPDIR:-/tmp}/yes-chef.XXXXXXXX")
pending=''
trap 'if [ -n "$pending" ]; then rm -f "$pending"; fi; rm -f "$stage/SKILL.md" "$stage/agents/openai.yaml" "$stage/references/"*.md; rmdir "$stage/agents" "$stage/references" "$stage"' EXIT
mkdir "$stage/agents" "$stage/references"
${writeLiteral('SKILL.md', skill)}
${writeLiteral('agents/openai.yaml', metadata)}

${refs.map(path => writeLiteral(path, readFileSync(join(source, path), 'utf8'))).join('\n')}

previous_release() {
  case "$(shasum -a 256 < "$target/SKILL.md" | awk '{print $1}')" in
    3a1462b788717496d8f264cc4c7a4108811f7dd1af16e56981da971809471940) return 0 ;;
    943c54ff41bc765d917c601718e67321b60a661e9656820ae4563990f324e354) return 0 ;;
    *) return 1 ;;
  esac
}
install_refs() {
  mkdir "$target/references"
  cp "$stage/references/"*.md "$target/references/"
}
matches() {
  [ ! -L "$target/references" ] && [ ! -L "$target/agents" ] || return 1
  for file in SKILL.md agents/openai.yaml ${refs.join(' ')}; do
    [ -f "$target/$file" ] && [ ! -L "$target/$file" ] &&
      cmp -s "$stage/$file" "$target/$file" || return 1
  done
}
if [ -e "$target" ] || [ -L "$target" ]; then
  if [ ! -L "$target" ] && matches; then
    echo "This version of Yes Chef is already installed."
    exit 0
  fi
  # Only migrate the two unmodified earlier desktop releases. Keep any other files.
  if [ -d "$target" ] && [ ! -L "$target" ] &&
     [ -f "$target/SKILL.md" ] && [ ! -L "$target/SKILL.md" ] &&
     [ -d "$target/agents" ] && [ ! -L "$target/agents" ] &&
     [ -f "$target/agents/openai.yaml" ] && [ ! -L "$target/agents/openai.yaml" ] &&
     cmp -s "$stage/agents/openai.yaml" "$target/agents/openai.yaml" &&
     [ ! -e "$target/references" ] && [ ! -L "$target/references" ] &&
     previous_release; then
    backup=$(mktemp "$target/previous.XXXXXXXX")
    cp "$target/SKILL.md" "$backup"
    cmp -s "$target/SKILL.md" "$backup"
    pending=$(mktemp "$target/upgrade.XXXXXXXX")
    cp "$stage/SKILL.md" "$pending"
    cmp -s "$stage/SKILL.md" "$pending"
    cmp -s "$backup" "$target/SKILL.md"
    install_refs
    mv -f "$pending" "$target/SKILL.md"
    matches || { echo "Could not verify update. Previous version at $backup." >&2; exit 1; }
    echo "Yes Chef updated. Previous version at $backup. Select Yes Chef in a new chat."
    exit 0
  fi
  echo "Found a different copy at $target. No files changed." >&2
  exit 1
fi
mkdir -p "$parent"
mkdir "$target"
mkdir "$target/agents"
cp "$stage/agents/openai.yaml" "$target/agents/openai.yaml"
install_refs
cp "$stage/SKILL.md" "$target/SKILL.md"
matches || { echo "Could not verify $target." >&2; exit 1; }
echo "Yes Chef installed in $target. In a new chat, select Yes Chef and give it a task."
`
  mkdirSync(folder, { recursive: true })
  const output = join(folder, 'Install-Yes-Chef.command')
  writeFileSync(output, installer, { flag: 'wx', mode: 0o755 })
  return output
}
