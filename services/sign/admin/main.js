const API = "/services/sign/api";

const $ = (id) => document.getElementById(id);
const out = (v) => ($("out").textContent = typeof v === "string" ? v : JSON.stringify(v, null, 2));

const FALLBACK_TOKEN_META = {
  "": { symbol: "ETH", decimals: 18, name: "Native ETH" },
  "0x0000000000000000000000000000000000000000": { symbol: "ETH", decimals: 18, name: "Native ETH" },
  "0xdac17f958d2ee523a2206206994597c13d831ec7": { symbol: "USDT", decimals: 6, name: "Tether USD" },
};

let tokenMetaMap = { ...FALLBACK_TOKEN_META };

function headers() {
  const token = $("adminToken").value.trim();
  return {
    "Content-Type": "application/json",
    "x-admin-token": token,
  };
}

function toBaseUnits(amountStr, decimals) {
  const v = (amountStr || "").trim();
  if (!v) return "";
  if (!/^\d+(\.\d+)?$/.test(v)) return "";

  const [i, f = ""] = v.split(".");
  const frac = (f + "0".repeat(decimals)).slice(0, decimals);
  const combined = (i + frac).replace(/^0+/, "") || "0";
  return combined;
}

function getSelectedTokenAddr() {
  return ($("token_addr").value || "").trim();
}

function renderTokenMeta() {
  const addr = getSelectedTokenAddr().toLowerCase();
  const meta = tokenMetaMap[addr] || { symbol: "UNKNOWN", decimals: "?", name: "Unknown token" };
  $("token_meta").textContent = `token: ${meta.symbol} / decimals: ${meta.decimals} / ${meta.name}`;
  $("max_help").textContent = `max_amount は ${meta.decimals} 桁基準（base units）`;

  const human = $("max_human").value;
  if (typeof meta.decimals === "number") {
    const raw = toBaseUnits(human, meta.decimals);
    if (raw) $("max_amount").value = raw;
  }
}

function fillSelect(selectEl, list, placeholder = "選択してください") {
  selectEl.innerHTML = "";
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = placeholder;
  selectEl.appendChild(empty);

  list.forEach((v) => {
    const opt = document.createElement("option");
    opt.value = v.value;
    opt.textContent = v.label;
    selectEl.appendChild(opt);
  });
}

async function loadOptions() {
  try {
    const res = await fetch(`${API}/admin/options`, { headers: headers() });
    const data = await res.json();
    if (!res.ok) return out(data);

    fillSelect(
      $("contract_select"),
      (data.contracts || []).map((v) => ({ value: v, label: v })),
      "contract候補"
    );

    const tokenOptions = (data.tokens || []).map((t) => {
      const key = String(t.address || "").toLowerCase();
      tokenMetaMap[key] = {
        symbol: t.symbol || "UNKNOWN",
        decimals: t.decimals,
        name: t.name || "Unknown token",
      };
      return {
        value: t.address,
        label: `${t.symbol || "UNKNOWN"} (dec:${t.decimals ?? "?"}) - ${t.address}`,
      };
    });
    fillSelect($("token_select"), tokenOptions, "token候補");

    fillSelect(
      $("to_select"),
      (data.toAddresses || []).map((v) => ({ value: v, label: v })),
      "to_address候補"
    );

    renderTokenMeta();
  } catch (e) {
    out(e.message);
  }
}

$("contract_select").onchange = () => {
  if ($("contract_select").value) $("contract_address").value = $("contract_select").value;
};

$("token_select").onchange = () => {
  if ($("token_select").value) $("token_addr").value = $("token_select").value;
  renderTokenMeta();
};

$("to_select").onchange = () => {
  if ($("to_select").value) $("to_address").value = $("to_select").value;
};

$("token_addr").oninput = renderTokenMeta;
$("max_human").oninput = renderTokenMeta;

$("genNonce").onclick = () => {
  $("nonce").value = Date.now();
};

$("reloadOptions").onclick = loadOptions;

$("load").onclick = async () => {
  try {
    await loadOptions();

    const res = await fetch(`${API}/admin/authorization/latest`, { headers: headers() });
    const data = await res.json();
    if (!res.ok) return out(data);

    const a = data.data;
    if (!a) return out("テンプレ未登録");

    $("chain_id").value = a.chain_id ?? "";
    $("contract_address").value = a.contract_address ?? "";
    $("token_addr").value = a.token ?? "";
    $("to_address").value = a.to_address ?? "";
    $("max_amount").value = a.max_amount ?? "";
    $("deadline").value = a.deadline ?? "";
    $("nonce").value = a.nonce ?? "";

    renderTokenMeta();
    out(data);
  } catch (e) {
    out(e.message);
  }
};

$("save").onclick = async () => {
  try {
    const payload = {
      chain_id: Number($("chain_id").value),
      contract_address: $("contract_address").value.trim(),
      token: $("token_addr").value.trim() || null,
      to_address: $("to_address").value.trim(),
      max_amount: $("max_amount").value.trim() || null,
      deadline: $("deadline").value.trim() || null,
      nonce: $("nonce").value.trim() || null,
    };

    const res = await fetch(`${API}/admin/authorization/update`, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    out(data);

    if (res.ok) {
      await loadOptions();
    }
  } catch (e) {
    out(e.message);
  }
};

async function loadPending() {
  const listEl = $("pendingList");
  listEl.innerHTML = "読み込み中...";

  try {
    const res = await fetch(`${API}/execute/pending`, { headers: headers() });
    const data = await res.json();
    if (!res.ok || !data.success) {
      listEl.textContent = JSON.stringify(data);
      return;
    }

    if (!data.data.length) {
      listEl.textContent = "承認待ちなし";
      return;
    }

    listEl.innerHTML = "";
    data.data.forEach((r) => {
      const wrap = document.createElement("div");
      wrap.style.border = "1px solid #ddd";
      wrap.style.padding = "10px";
      wrap.style.margin = "8px 0";

      const info = document.createElement("div");
      info.innerHTML = `
        <div><b>requestId:</b> ${r.id}</div>
        <div><b>authId:</b> ${r.auth_id}</div>
        <div><b>owner:</b> ${r.owner}</div>
        <div><b>amount:</b> ${r.amount}</div>
        <div><b>created:</b> ${r.created_at}</div>
      `;

      const btn = document.createElement("button");
      btn.textContent = `requestId ${r.id} を承認実行`;
      btn.onclick = async () => {
        btn.disabled = true;
        try {
          const rr = await fetch(`${API}/execute/approve`, {
            method: "POST",
            headers: headers(),
            body: JSON.stringify({ requestId: r.id }),
          });
          const d = await rr.json();
          out(d);
          await loadPending();
        } catch (e) {
          out(e.message);
        } finally {
          btn.disabled = false;
        }
      };

      wrap.appendChild(info);
      wrap.appendChild(btn);
      listEl.appendChild(wrap);
    });
  } catch (e) {
    listEl.textContent = e.message;
  }
}

$("loadPending").onclick = loadPending;

// 初期表示
loadOptions();
renderTokenMeta();
