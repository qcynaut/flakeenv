# FlakeEnv

Automatically loads environment variables from `flake.nix` and `.envrc` into your VS Code workspace — so integrated terminals, tasks, and extensions all see the right environment.

## How It Works

1. **`flake.nix` detected** → runs `nix develop . -c env` and captures new/changed variables
2. **`.envrc` detected** → runs `direnv export json` (layered on top of the Nix env) and merges the result
3. All collected variables are injected into VS Code's `EnvironmentVariableCollection`, which means:
   - Integrated terminals inherit them automatically
   - Tasks and build scripts see them
   - The variables persist across VS Code restarts

The extension activates automatically when a workspace contains `flake.nix` or `.envrc`.

## Requirements

- **[Nix](https://nixos.org/)** — required if using `flake.nix` (with flakes enabled)
- **[direnv](https://direnv.net/)** — required if using `.envrc`

## Commands

| Command | Description |
|---|---|
| `FlakeEnv: Reload Environment` | Re-run environment detection and reload all variables |

## Status Bar

The extension shows a status indicator in the bottom status bar:

- `$(sync~spin) FlakeEnv` — loading environment
- `✓ FlakeEnv: N vars` — successfully loaded N variables
- `⚠ FlakeEnv` — an error occurred (check the **FlakeEnv** output channel)

Click the status bar item to reload.

## How Filtering Works

- **Nix**: The extension diffs `nix develop . -c env` output against VS Code's own process environment, injecting only new or changed variables. Internal Nix vars (`__*`, `NIX_BUILD_*`, `IN_NIX_SHELL`) are excluded.
- **direnv**: `direnv export json` already outputs only the diff, so all returned variables are injected directly.

## License

[MIT](LICENSE)
