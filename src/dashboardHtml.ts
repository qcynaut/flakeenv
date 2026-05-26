import * as vscode from 'vscode';

export function getDashboardHtml(
	webview: vscode.Webview,
	nonce: string,
): string {
	return /*html*/ `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<meta http-equiv="Content-Security-Policy"
		content="default-src 'none'; style-src ${webview.cspSource} 'nonce-${nonce}'; script-src 'nonce-${nonce}';" />
	<title>FlakeEnv Dashboard</title>
	<style nonce="${nonce}">
		:root {
			--bg: var(--vscode-editor-background);
			--surface: var(--vscode-editorWidget-background, var(--vscode-sideBar-background));
			--surface-2: color-mix(in srgb, var(--surface) 85%, var(--bg));
			--text: var(--vscode-editor-foreground);
			--muted: var(--vscode-descriptionForeground);
			--border: var(--vscode-widget-border, var(--vscode-editorWidget-border, rgba(128,128,128,0.2)));
			--focus: var(--vscode-focusBorder);
			--accent: var(--vscode-textLink-foreground);
			--btn-bg: var(--vscode-button-background);
			--btn-fg: var(--vscode-button-foreground);
			--btn-hover: var(--vscode-button-hoverBackground);
			--ok: hsl(145 62% 50%);
			--warn: hsl(40 88% 56%);
			--err: var(--vscode-errorForeground, hsl(0 82% 62%));
			--nix: hsl(207 90% 62%);
			--direnv: hsl(158 68% 50%);
			--skip: hsl(36 86% 56%);
			--r-sm: 8px;
			--r-md: 12px;
			--r-lg: 16px;
			--sp-1: 6px;
			--sp-2: 10px;
			--sp-3: 14px;
			--sp-4: 18px;
			--sp-5: 24px;
			--t: 180ms cubic-bezier(0.2, 0.7, 0.2, 1);
		}

		* { box-sizing: border-box; }
		body {
			margin: 0;
			font-family: var(--vscode-font-family, system-ui, sans-serif);
			font-size: var(--vscode-font-size, 13px);
			color: var(--text);
			background: radial-gradient(1200px 340px at -15% -20%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%), var(--bg);
		}

		.dashboard {
			max-width: 1080px;
			margin: 0 auto;
			padding: var(--sp-5);
			animation: rise 260ms ease-out;
		}
		@keyframes rise {
			from { opacity: 0; transform: translateY(8px); }
			to { opacity: 1; transform: translateY(0); }
		}

		.header {
			display: flex;
			align-items: center;
			gap: var(--sp-3);
			margin-bottom: var(--sp-4);
		}
		.logo {
			width: 42px;
			height: 42px;
			border-radius: 10px;
			display: grid;
			place-items: center;
			font-size: 20px;
			background: linear-gradient(145deg, hsl(206 90% 58%), hsl(191 86% 52%));
			box-shadow: 0 10px 26px hsl(205 90% 56% / 0.22);
		}
		.title h1 { margin: 0; font-size: 20px; }
		.title p { margin: 2px 0 0; color: var(--muted); font-size: 12px; }
		.actions { margin-left: auto; display: flex; gap: var(--sp-1); flex-wrap: wrap; justify-content: end; }

		.btn {
			border: 1px solid var(--border);
			border-radius: var(--r-sm);
			background: var(--surface);
			color: var(--text);
			padding: 7px 12px;
			cursor: pointer;
			transition: all var(--t);
			font: inherit;
		}
		.btn:hover { border-color: var(--focus); background: var(--surface-2); }
		.btn.primary { background: var(--btn-bg); color: var(--btn-fg); border-color: transparent; }
		.btn.primary:hover { background: var(--btn-hover); }
		.btn:focus-visible, .tab:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--focus); outline-offset: 1px; }

		.pill {
			display: inline-flex;
			align-items: center;
			gap: 8px;
			font-size: 11px;
			font-weight: 700;
			padding: 5px 10px;
			border-radius: 999px;
			text-transform: uppercase;
			letter-spacing: 0.35px;
		}
		.pill .dot { width: 8px; height: 8px; border-radius: 50%; }
		.pill.ok { background: hsl(145 62% 50% / 0.15); color: var(--ok); }
		.pill.ok .dot { background: var(--ok); }
		.pill.error { background: hsl(0 70% 50% / 0.14); color: var(--err); }
		.pill.error .dot { background: var(--err); }
		.pill.loading { background: hsl(40 88% 56% / 0.15); color: var(--warn); }
		.pill.loading .dot { background: var(--warn); }

		.stats { display: grid; grid-template-columns: repeat(auto-fit,minmax(156px,1fr)); gap: var(--sp-2); margin-bottom: var(--sp-3); }
		.card {
			border: 1px solid var(--border);
			border-radius: var(--r-md);
			padding: var(--sp-3);
			background: linear-gradient(180deg, color-mix(in srgb, var(--surface) 85%, transparent), var(--surface));
			cursor: pointer;
			transition: transform var(--t), border-color var(--t);
		}
		.card:hover { transform: translateY(-2px); border-color: var(--focus); }
		.card h2 { margin: 0; font-size: 27px; letter-spacing: -0.6px; }
		.card p { margin: 4px 0 0; font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; }
		.card.nix h2 { color: var(--nix); }
		.card.direnv h2 { color: var(--direnv); }
		.card.skipped h2 { color: var(--skip); }

		.control-panel {
			border: 1px solid var(--border);
			border-radius: var(--r-lg);
			padding: var(--sp-3);
			background: var(--surface);
			margin-bottom: var(--sp-3);
		}
		.search-row { display: grid; grid-template-columns: 1fr auto auto auto; gap: var(--sp-1); }
		.search {
			position: relative;
		}
		.search input {
			width: 100%;
			border: 1px solid var(--border);
			border-radius: var(--r-sm);
			background: var(--bg);
			padding: 9px 12px 9px 34px;
			color: var(--text);
			font: inherit;
		}
		.search .icon { position: absolute; left: 11px; top: 8px; color: var(--muted); }
		select, .toggle {
			border: 1px solid var(--border);
			border-radius: var(--r-sm);
			background: var(--bg);
			color: var(--text);
			padding: 8px 10px;
			font: inherit;
		}
		.toggle { cursor: pointer; white-space: nowrap; }
		.toggle.active { border-color: var(--focus); background: color-mix(in srgb, var(--focus) 12%, var(--bg)); }

		.tabs {
			display: flex;
			gap: 4px;
			margin-top: var(--sp-2);
			padding: 4px;
			background: var(--bg);
			border: 1px solid var(--border);
			border-radius: var(--r-sm);
		}
		.tab {
			flex: 1;
			padding: 8px 10px;
			border: 0;
			border-radius: 6px;
			background: transparent;
			color: var(--muted);
			font: inherit;
			font-weight: 600;
			cursor: pointer;
		}
		.tab:hover { color: var(--text); background: color-mix(in srgb, var(--surface) 80%, transparent); }
		.tab.active { color: var(--text); background: var(--surface); }

		.count-line {
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin: 10px 2px 0;
			font-size: 12px;
			color: var(--muted);
		}

		.list { display: flex; flex-direction: column; gap: 8px; margin-top: var(--sp-3); }
		.item {
			border: 1px solid var(--border);
			border-radius: var(--r-md);
			overflow: hidden;
			background: var(--surface);
		}
		.item-header {
			display: grid;
			grid-template-columns: auto 1fr auto auto auto;
			align-items: center;
			gap: 10px;
			padding: 10px 12px;
			cursor: pointer;
		}
		.item-header:hover { background: var(--surface-2); }
		.item.dense .item-header { padding: 7px 10px; }
		.chev { color: var(--muted); transition: transform var(--t); }
		.item.expanded .chev { transform: rotate(90deg); }
		.name {
			font-family: var(--vscode-editor-font-family, monospace);
			font-weight: 600;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.badge { font-size: 10px; padding: 2px 8px; border-radius: 999px; text-transform: uppercase; font-weight: 700; }
		.badge.nix { color: var(--nix); background: hsl(207 90% 60% / 0.13); }
		.badge.direnv { color: var(--direnv); background: hsl(158 68% 50% / 0.13); }
		.badge.skipped { color: var(--skip); background: hsl(36 86% 56% / 0.13); }
		.preview {
			font-family: var(--vscode-editor-font-family, monospace);
			color: var(--muted);
			font-size: 11px;
			max-width: 340px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.len { font-size: 11px; color: var(--muted); min-width: 56px; text-align: right; }

		.item-body { display: none; border-top: 1px solid var(--border); padding: 10px 12px 12px; }
		.item.expanded .item-body { display: block; }
		.value {
			margin: 0;
			padding: 10px;
			border: 1px solid var(--border);
			border-radius: var(--r-sm);
			background: var(--bg);
			font-family: var(--vscode-editor-font-family, monospace);
			white-space: pre-wrap;
			word-break: break-all;
			max-height: 300px;
			overflow: auto;
		}
		.paths { list-style: none; margin: 0; padding: 0; }
		.paths li {
			font-family: var(--vscode-editor-font-family, monospace);
			padding: 4px 0;
			border-bottom: 1px dashed var(--border);
			word-break: break-all;
		}
		.paths li:last-child { border-bottom: 0; }
		.item-actions { display: flex; gap: 8px; margin-top: 10px; align-items: center; }
		.meta { color: var(--muted); font-size: 11px; }
		.copy.copied { border-color: hsl(145 60% 44% / 0.35); color: var(--ok); }
		.skip-note { margin-top: 8px; padding: 8px 10px; border-radius: var(--r-sm); color: var(--skip); background: hsl(36 86% 56% / 0.13); }

		.notice {
			position: sticky;
			top: 10px;
			z-index: 5;
			margin-bottom: 10px;
			padding: 9px 12px;
			border-radius: var(--r-sm);
			border: 1px solid var(--border);
			background: var(--surface);
			font-size: 12px;
			opacity: 0;
			transform: translateY(-4px);
			pointer-events: none;
			transition: all var(--t);
		}
		.notice.show { opacity: 1; transform: translateY(0); }

		.state { text-align: center; padding: 70px 16px; color: var(--muted); }
		.state .big { font-size: 36px; margin-bottom: 10px; }
		.footer { margin-top: var(--sp-4); text-align: center; color: var(--muted); font-size: 11px; }

		@media (max-width: 820px) {
			.dashboard { padding: var(--sp-4); }
			.search-row { grid-template-columns: 1fr 1fr; }
			.item-header { grid-template-columns: auto 1fr auto auto; }
			.preview { grid-column: 2 / 5; max-width: none; }
			.len { display: none; }
		}
	</style>
</head>
<body>
	<div class="dashboard" id="dashboard">
		<div class="state"><div class="big">⏳</div>Loading environment…</div>
	</div>

	<script nonce="${nonce}">
		const vscode = acquireVsCodeApi();

		let envData = null;
		let readyTimeout = null;
		let state = {
			tab: 'all',
			query: '',
			sort: 'name',
			dense: false,
			pathsOnly: false,
			masked: false,
			expanded: {},
		};
		const restored = vscode.getState();
		if (restored && typeof restored === 'object') {
			state = { ...state, ...restored };
		}

		window.addEventListener('message', (event) => {
			const msg = event.data;
			if (msg.type === 'update') {
				envData = msg.data;
				render();
			}
		});

		window.addEventListener('error', (event) => {
			const root = document.getElementById('dashboard');
			if (!root) {
				return;
			}
			root.innerHTML = renderHeader('error') + '<div class="state"><div class="big">⚠️</div><div style="font-weight:700;color:var(--err)">Dashboard script error</div><div style="margin-top:8px">Reload, and if this continues share the output panel logs.</div><pre class="value" style="display:inline-block;text-align:left;max-width:860px;margin-top:12px">' + String(event.message || 'Unknown script error') + '</pre></div>';
		});

		function persist() {
			vscode.setState(state);
		}

		function render() {
			const root = document.getElementById('dashboard');
			if (!envData) {
				root.innerHTML = '<div class="state"><div class="big">⏳</div>Loading environment…</div>';
				return;
			}
			if (readyTimeout) {
				clearTimeout(readyTimeout);
				readyTimeout = null;
			}

			if (envData.status === 'error') {
				root.innerHTML = renderError();
				return;
			}

			if (envData.status === 'empty' || (envData.injected.length === 0 && envData.skipped.length === 0)) {
				root.innerHTML = renderEmpty();
				return;
			}

			root.innerHTML = renderDashboard();
		}

			function renderHeader(status) {
				const statusMap = {
					ok: '<span class="pill ok"><span class="dot"></span>Loaded</span>',
					error: '<span class="pill error"><span class="dot"></span>Error</span>',
					loading: '<span class="pill loading"><span class="dot"></span>Loading</span>',
				};
				return ''
					+ '<div class="header">'
					+ '<div class="logo">❄</div>'
					+ '<div class="title">'
					+ '<h1>FlakeEnv Dashboard</h1>'
					+ '<p>Inspect and manage injected variables with faster controls</p>'
					+ '</div>'
					+ '<div class="actions">'
					+ (statusMap[status] || '')
						+ '<button class="btn" data-action="expand">Expand</button>'
						+ '<button class="btn" data-action="collapse">Collapse</button>'
						+ '<button class="btn" data-action="copy-visible">Copy Visible</button>'
						+ '<button class="btn primary" data-action="reload">Reload</button>'
					+ '</div>'
					+ '</div>';
			}

		function renderDashboard() {
			const nixVars = envData.injected.filter(v => v.source === 'nix');
			const direnvVars = envData.injected.filter(v => v.source === 'direnv');
			const skippedVars = envData.skipped || [];
			const totalSeen = envData.injected.length + skippedVars.length;
			const coverage = totalSeen > 0 ? Math.round((envData.injected.length / totalSeen) * 100) : 0;
			const filtered = getFilteredVars();
			const ts = envData.loadedAt ? new Date(envData.loadedAt).toLocaleString() : '';

				return ''
					+ '<div class="notice" id="notice"></div>'
					+ renderHeader('ok')
					+ '<div class="stats">'
					+ '<div class="card" data-tab="all" role="button" tabindex="0"><h2>' + envData.injected.length + '</h2><p>Injected Total</p></div>'
					+ '<div class="card nix" data-tab="nix" role="button" tabindex="0"><h2>' + nixVars.length + '</h2><p>From Nix</p></div>'
					+ '<div class="card direnv" data-tab="direnv" role="button" tabindex="0"><h2>' + direnvVars.length + '</h2><p>From Direnv</p></div>'
					+ '<div class="card skipped" data-tab="skipped" role="button" tabindex="0"><h2>' + skippedVars.length + '</h2><p>Skipped</p></div>'
					+ '<div class="card"><h2>' + coverage + '%</h2><p>Injection Coverage</p></div>'
					+ '</div>'
					+ '<div class="control-panel">'
					+ '<div class="search-row">'
					+ '<div class="search"><span class="icon">🔍</span><input id="search" data-control="search" placeholder="Search by name or value ( / to focus )" value="' + escAttr(state.query) + '" /></div>'
					+ '<select data-control="sort">'
					+ '<option value="name" ' + (state.sort === 'name' ? 'selected' : '') + '>Sort: Name</option>'
					+ '<option value="source" ' + (state.sort === 'source' ? 'selected' : '') + '>Sort: Source</option>'
					+ '<option value="length" ' + (state.sort === 'length' ? 'selected' : '') + '>Sort: Length</option>'
					+ '</select>'
					+ '<button class="toggle ' + (state.pathsOnly ? 'active' : '') + '" data-action="toggle-paths">Path-like only</button>'
					+ '<button class="toggle ' + (state.masked ? 'active' : '') + '" data-action="toggle-masked">Mask Values</button>'
					+ '</div>'
					+ '<div class="tabs">'
					+ '<button class="tab ' + (state.tab === 'all' ? 'active' : '') + '" data-tab="all">All (' + envData.injected.length + ')</button>'
					+ '<button class="tab ' + (state.tab === 'nix' ? 'active' : '') + '" data-tab="nix">Nix (' + nixVars.length + ')</button>'
					+ '<button class="tab ' + (state.tab === 'direnv' ? 'active' : '') + '" data-tab="direnv">Direnv (' + direnvVars.length + ')</button>'
					+ '<button class="tab ' + (state.tab === 'skipped' ? 'active' : '') + '" data-tab="skipped">Skipped (' + skippedVars.length + ')</button>'
					+ '</div>'
					+ '<div class="count-line">'
					+ '<span>' + filtered.length + ' visible variable' + (filtered.length === 1 ? '' : 's') + '</span>'
					+ '<span><button class="btn" data-action="toggle-dense">' + (state.dense ? 'Comfortable Mode' : 'Dense Mode') + '</button></span>'
					+ '</div>'
					+ '</div>'
					+ '<div class="list" id="list">' + (filtered.length ? filtered.map((v, i) => renderVar(v, i)).join('') : renderNoResults()) + '</div>'
					+ '<div class="footer">' + (ts ? 'Last loaded at ' + esc(ts) : '') + '</div>';
			}

		function renderError() {
				return renderHeader('error') + '<div class="state"><div class="big">⚠️</div><div style="color:var(--err);font-weight:700;margin-bottom:8px">Failed to load environment</div><div class="value" style="display:inline-block;text-align:left;max-width:800px">' + esc(envData.errorMessage || 'Unknown error') + '</div><div style="margin-top:12px"><button class="btn primary" data-action="reload">Retry</button></div></div>';
		}

		function renderEmpty() {
			return renderHeader('ok') + '<div class="state"><div class="big">📦</div><div style="font-weight:700">No environment data yet</div><div style="margin-top:8px">No flake.nix/.envrc variables were produced in this workspace.</div></div>';
		}

		function renderNoResults() {
			return '<div class="state" style="padding:40px 16px"><div class="big" style="font-size:30px">🔎</div>No variables match the current filters.</div>';
		}

		function renderVar(v, index) {
			const skipped = v.reason !== undefined;
			const sourceClass = skipped ? 'skipped' : v.source;
			const sourceLabel = skipped ? 'skipped' : v.source;
			const key = encodeURIComponent(v.name + '|' + sourceLabel);
			const expanded = !!state.expanded[key];
			const pathLike = isPathLike(v.name, v.value);
			const displayValue = state.masked ? '•'.repeat(Math.min(32, Math.max(8, (v.value || '').length))) : (v.value || '');
			const body = pathLike && !state.masked
				? '<ul class="paths">' + v.value.split(':').map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>'
				: '<pre class="value">' + esc(displayValue) + '</pre>';

				return ''
					+ '<div class="item ' + (expanded ? 'expanded' : '') + ' ' + (state.dense ? 'dense' : '') + '" style="animation-delay:' + Math.min(index * 20, 280) + 'ms">'
					+ '<div class="item-header" data-card-key="' + escAttr(key) + '" role="button" tabindex="0">'
					+ '<span class="chev">▶</span>'
					+ '<span class="name">' + esc(v.name) + '</span>'
					+ '<span class="badge ' + sourceClass + '">' + sourceLabel + '</span>'
					+ '<span class="preview">' + esc(truncate(displayValue, 90)) + '</span>'
					+ '<span class="len">' + (v.value || '').length + 'ch</span>'
					+ '</div>'
					+ '<div class="item-body">'
					+ body
					+ '<div class="item-actions">'
					+ '<button class="btn copy" data-action="copy-one" data-name="' + escAttr(v.name) + '" data-source="' + escAttr(sourceLabel) + '">Copy Value</button>'
					+ '<button class="btn" data-action="copy-export" data-name="' + escAttr(v.name) + '" data-source="' + escAttr(sourceLabel) + '">Copy as export</button>'
					+ '<span class="meta">Source: ' + sourceLabel + ' | Length: ' + (v.value || '').length + ' chars' + (pathLike ? ' | ' + v.value.split(':').length + ' path entries' : '') + '</span>'
					+ '</div>'
					+ (skipped && v.reason ? '<div class="skip-note">Skip reason: ' + esc(v.reason) + '</div>' : '')
					+ '</div>'
					+ '</div>';
			}

		function getFilteredVars() {
			let vars = [];
			if (state.tab === 'all') vars = [...envData.injected];
			if (state.tab === 'nix') vars = envData.injected.filter(v => v.source === 'nix');
			if (state.tab === 'direnv') vars = envData.injected.filter(v => v.source === 'direnv');
			if (state.tab === 'skipped') vars = [...(envData.skipped || [])];

			if (state.query) {
				const q = state.query.toLowerCase();
				vars = vars.filter(v =>
					(v.name || '').toLowerCase().includes(q) ||
					(v.value || '').toLowerCase().includes(q)
				);
			}

			if (state.pathsOnly) {
				vars = vars.filter(v => isPathLike(v.name, v.value));
			}

			if (state.sort === 'length') vars.sort((a, b) => (b.value || '').length - (a.value || '').length || a.name.localeCompare(b.name));
			if (state.sort === 'source') vars.sort((a, b) => (a.source || 'skipped').localeCompare(b.source || 'skipped') || a.name.localeCompare(b.name));
			if (state.sort === 'name') vars.sort((a, b) => a.name.localeCompare(b.name));

			return vars;
		}

			function switchTab(tab) { state.tab = tab; persist(); render(); }
			function onSearch(value, caret) {
				state.query = value;
				persist();
				render();
				const input = document.getElementById('search');
				if (input) {
					const pos = Math.min(caret == null ? value.length : caret, value.length);
					input.focus();
					input.setSelectionRange(pos, pos);
				}
			}
			function setSort(value) { state.sort = value; persist(); render(); }
			function toggleDense() { state.dense = !state.dense; persist(); render(); }
			function togglePathsOnly() { state.pathsOnly = !state.pathsOnly; persist(); render(); }
			function toggleMasked() { state.masked = !state.masked; persist(); render(); }

		function toggleCard(key) {
			state.expanded[key] = !state.expanded[key];
			persist();
			render();
		}

		function toggleAll(expand) {
			if (!envData) return;
			const vars = getFilteredVars();
			for (const v of vars) {
				const sourceLabel = v.reason !== undefined ? 'skipped' : v.source;
				const key = encodeURIComponent(v.name + '|' + sourceLabel);
				state.expanded[key] = expand;
			}
			persist();
			render();
		}

		function findVar(name, source) {
			const all = [...(envData.injected || []), ...(envData.skipped || [])];
			for (const v of all) {
				const label = v.reason !== undefined ? 'skipped' : v.source;
				if (v.name === name && label === source) return v;
			}
			return null;
		}

			function copyOne(name, source, btn) {
				const v = findVar(name, source);
				if (!v) return;
				vscode.postMessage({ type: 'copy', value: v.value });
				flash('Copied value for ' + name);
				markCopied(btn);
			}

			function copyAsExport(name, source, btn) {
				const v = findVar(name, source);
				if (!v) return;
				vscode.postMessage({ type: 'copy', value: 'export ' + v.name + '=' + shellQuote(v.value) });
				flash('Copied export statement for ' + name);
				markCopied(btn);
			}

		function copyVisible() {
			const vars = getFilteredVars();
			if (!vars.length) {
				flash('No visible variables to copy');
				return;
			}
				const payload = vars.map(v => v.name + '=' + (v.value || '')).join('\\n');
				vscode.postMessage({ type: 'copy', value: payload });
				flash('Copied ' + vars.length + ' visible variable' + (vars.length === 1 ? '' : 's'));
			}

		function markCopied(btn) {
			if (!btn) return;
			const original = btn.textContent;
			btn.classList.add('copied');
			btn.textContent = 'Copied';
			setTimeout(() => {
				btn.classList.remove('copied');
				btn.textContent = original;
			}, 1000);
		}

		function flash(msg) {
			const el = document.getElementById('notice');
			if (!el) return;
			el.textContent = msg;
			el.classList.add('show');
			setTimeout(() => el.classList.remove('show'), 1200);
		}

		function reload() {
			vscode.postMessage({ type: 'reload' });
		}

		function renderNoDataTimeout() {
			if (envData) {
				return;
			}
			const root = document.getElementById('dashboard');
			if (!root) {
				return;
			}
				root.innerHTML = renderHeader('loading') + '<div class="state"><div class="big">⌛</div><div style="font-weight:700">Still waiting for environment data</div><div style="margin-top:8px">No update reached the dashboard yet. Try Reload.</div><div style="margin-top:12px"><button class="btn primary" data-action="reload">Reload</button></div></div>';
			}

			document.addEventListener('click', (event) => {
				const target = event.target;
				if (!target || typeof target.closest !== 'function') {
					return;
				}

				const actionEl = target.closest('[data-action]');
				if (actionEl) {
					event.preventDefault();
					handleAction(actionEl);
					return;
				}

				const tabEl = target.closest('[data-tab]');
				if (tabEl) {
					event.preventDefault();
					switchTab(tabEl.dataset.tab);
					return;
				}

				const itemHeader = target.closest('[data-card-key]');
				if (itemHeader) {
					event.preventDefault();
					toggleCard(itemHeader.dataset.cardKey);
				}
			});

			document.addEventListener('input', (event) => {
				const control = event.target;
				if (!control || control.dataset?.control !== 'search') {
					return;
				}
				onSearch(control.value, control.selectionStart);
			});

			document.addEventListener('change', (event) => {
				const control = event.target;
				if (!control || control.dataset?.control !== 'sort') {
					return;
				}
				setSort(control.value);
			});

			function handleAction(el) {
				switch (el.dataset.action) {
					case 'expand':
						toggleAll(true);
						break;
					case 'collapse':
						toggleAll(false);
						break;
					case 'copy-visible':
						copyVisible();
						break;
					case 'reload':
						reload();
						break;
					case 'toggle-dense':
						toggleDense();
						break;
					case 'toggle-paths':
						togglePathsOnly();
						break;
					case 'toggle-masked':
						toggleMasked();
						break;
					case 'copy-one':
						copyOne(el.dataset.name || '', el.dataset.source || '', el);
						break;
					case 'copy-export':
						copyAsExport(el.dataset.name || '', el.dataset.source || '', el);
						break;
				}
			}

			window.addEventListener('keydown', (e) => {
				if (e.key === '/' && !(e.metaKey || e.ctrlKey || e.altKey)) {
					e.preventDefault();
					const input = document.getElementById('search');
					if (input) input.focus();
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'r') {
				e.preventDefault();
				reload();
			}
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				state.query = '';
					persist();
					render();
				}

				if ((e.key === 'Enter' || e.key === ' ') && e.target && typeof e.target.closest === 'function') {
					const actionable = e.target.closest('[data-tab], [data-card-key]');
					if (actionable) {
						e.preventDefault();
						actionable.click();
					}
				}
			});

		function esc(str) {
			const d = document.createElement('div');
			d.textContent = str == null ? '' : String(str);
			return d.innerHTML;
		}

			function escAttr(str) {
				return esc(str).split('"').join('&quot;');
			}

		function truncate(str, max) {
			if (!str || str.length <= max) return str || '';
			return str.slice(0, max) + '…';
		}

		function shellQuote(str) {
			const s = String(str || '');
			return "'" + s.split("'").join("'\\\\''") + "'";
		}

		function isPathLike(name, value) {
			if (!name || !value) return false;
			const names = [
				'PATH', 'MANPATH', 'INFOPATH', 'PKG_CONFIG_PATH', 'XDG_DATA_DIRS',
				'ACLOCAL_PATH', 'CMAKE_PREFIX_PATH', 'LD_LIBRARY_PATH', 'LIBRARY_PATH',
				'C_INCLUDE_PATH', 'CPLUS_INCLUDE_PATH', 'PYTHONPATH', 'PERL5LIB',
				'NODE_PATH', 'GEM_PATH', 'GOPATH'
			];
			if (names.includes(name)) return true;
			if ((name.endsWith('_PATH') || name.endsWith('_DIRS')) && value.includes(':') && value.includes('/')) return true;
			return false;
		}

		vscode.postMessage({ type: 'ready' });
		readyTimeout = setTimeout(renderNoDataTimeout, 2500);
	</script>
</body>
</html>`;
}
