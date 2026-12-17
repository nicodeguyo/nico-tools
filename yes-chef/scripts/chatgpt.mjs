// Build a self-contained macOS installer. Its only inputs are the repository
// skill and license. Keep personal settings and the Claude package out of it.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..', '..')
const source = join(root, 'plugins', 'yes-chef', 'skills', 'yes-chef')

function buildInstaller() {
  const skill = readFileSync(join(source, 'SKILL.md'), 'utf8')
  const metadata = readFileSync(join(source, 'agents', 'openai.yaml'), 'utf8')
  const refs = ['ambition', 'validation', 'orchestration', 'grilling'].map(n => 'references/' + n + '.md')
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
pending_guide=''
trap 'if [ -n "$pending_guide" ]; then rm -f "$pending_guide"; fi; if [ -n "$pending" ]; then rm -f "$pending"; fi; rm -f "$stage/SKILL.md" "$stage/agents/openai.yaml" "$stage/references/"*.md; rmdir "$stage/agents" "$stage/references" "$stage"' EXIT
mkdir "$stage/agents" "$stage/references"
${writeLiteral('SKILL.md', skill)}
${writeLiteral('agents/openai.yaml', metadata)}

${refs.map(path => writeLiteral(path, readFileSync(join(source, path), 'utf8'))).join('\n')}

compatible_release() {
  previous=no_guides
  case "$(shasum -a 256 < "$target/SKILL.md" | awk '{print $1}')" in
    3a1462b788717496d8f264cc4c7a4108811f7dd1af16e56981da971809471940) ;;
    943c54ff41bc765d917c601718e67321b60a661e9656820ae4563990f324e354) ;;
    96564b59f16d99089a5090fed433d2860cf40af95d44539e524f2f0032d546ba)
      previous=v030
      [ -d "$target/references" ] && [ ! -L "$target/references" ] || return 1
      for guide in ambition validation orchestration; do
        path="references/$guide.md"
        [ ! -L "$target/$path" ] && [ -f "$target/$path" ] &&
          cmp -s "$stage/$path" "$target/$path" || return 1
      done
      [ ! -e "$target/references/grilling.md" ] && [ ! -L "$target/references/grilling.md" ]
      return $? ;;
    *) return 1 ;;
  esac
  [ ! -e "$target/references" ] && [ ! -L "$target/references" ]
}
previous=no_guides
install_refs() {
  if [ "$previous" = v030 ]; then
    # The other guides are unchanged. Publish the extra guide without overwriting local edits.
    pending_guide=$(mktemp "$target/references/upgrade.XXXXXXXX")
    cp "$stage/references/grilling.md" "$pending_guide"
    cmp -s "$stage/references/grilling.md" "$pending_guide"
    ln "$pending_guide" "$target/references/grilling.md"
    rm -f "$pending_guide"
    pending_guide=''
    return 0
  fi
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
    echo "Yes Chef 0.4.0 is already installed."
    exit 0
  fi
  # Only migrate recognized unmodified desktop releases. Keep any other files.
  if [ -d "$target" ] && [ ! -L "$target" ] &&
     [ -f "$target/SKILL.md" ] && [ ! -L "$target/SKILL.md" ] &&
     [ -d "$target/agents" ] && [ ! -L "$target/agents" ] &&
     [ -f "$target/agents/openai.yaml" ] && [ ! -L "$target/agents/openai.yaml" ] &&
     cmp -s "$stage/agents/openai.yaml" "$target/agents/openai.yaml" &&
     compatible_release; then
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
    echo "Yes Chef updated to 0.4.0. Previous version at $backup. Select Yes Chef in a new chat."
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
echo "Yes Chef 0.4.0 installed in $target. In a new chat, select Yes Chef and give it a task."
`
  return installer
}

export function exportChatGPT(folder) {
  const installer = buildInstaller()
  mkdirSync(folder, { recursive: true })
  const output = join(folder, 'Install-Yes-Chef.command')
  writeFileSync(output, installer, { flag: 'wx', mode: 0o755 })
  return output
}

// Build the optional combined update separately. The offline installer never calls Claude.
export function exportMac(folder) {
  const offline = buildInstaller()
  const combined = `#!/bin/sh
# Yes Chef 0.4.0 for ChatGPT desktop, Codex and existing nico-tools Claude Code users.
set -eu
(
${offline}
)
cfg="\${CLAUDE_CONFIG_DIR:-$HOME/.claude}/plugins"
market="$cfg/known_marketplaces.json"
installed="$cfg/installed_plugins.json"
if [ ! -f "$installed" ] || [ ! -f "$market" ]; then
  echo "No Claude Code user installation found. Skipping Claude Code."
  exit 0
fi
field() { /usr/bin/plutil -extract "$1" raw "$2" 2>/dev/null || true; }
if [ "$(field nico-tools.source.source "$market")" != github ] ||
   [ "$(field nico-tools.source.repo "$market")" != nicodeguyo/nico-tools ] ||
   [ "$(field plugins.yes-chef@nico-tools.0.scope "$installed")" != user ]; then
  echo "No matching nico-tools Claude Code user installation. Skipping Claude Code."
  exit 0
fi
if [ "$(field plugins.yes-chef@nico-tools.0.version "$installed")" = 0.4.0 ]; then
  echo "Claude Code already has Yes Chef 0.4.0."
  exit 0
fi
cli="$HOME/.local/bin/claude"
if [ ! -x "$cli" ]; then cli=$(command -v claude || true); fi
if [ -z "$cli" ]; then echo "Claude Code CLI unavailable. Claude update pending." >&2; exit 1; fi
echo "Updating the existing Claude Code plugin from nicodeguyo/nico-tools…"
"$cli" plugin marketplace update nico-tools &&
  "$cli" plugin update yes-chef@nico-tools --scope user || {
    echo "ChatGPT and Codex are ready. The Claude Code update is pending." >&2
    exit 1
  }
version=$(field plugins.yes-chef@nico-tools.0.version "$installed")
echo "Claude Code reports Yes Chef $version. Reopen Claude Code to load it."
[ "$version" = 0.4.0 ] || { echo "Claude Code did not report version 0.4.0." >&2; exit 1; }
`
  mkdirSync(folder, { recursive: true })
  const output = join(folder, 'Yes-Chef-0.4.0.command')
  writeFileSync(output, combined, { flag: 'wx', mode: 0o755 })
  return output
}
