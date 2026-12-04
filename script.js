if ($request.method !== "POST") {
  $done({});
}

if ($request.url !== "https://server.hackgameios.com/v1/activate") {
  $done({});
}

const body = JSON.stringify({
  status: "ok",
  token: 1,
  expires_at: 4950060737,
  tier: "standard",
  key_masked: "CRACKED-BY-DUCC",
  seat_state: "seated",
  heartbeat: 600,
  grace: 21600,
  seats: 1,
  devices_used: 1,
  seats_free: 0,
  resets_left: 3,
  reset_limit: 3,
  validity: "1d",
  remaining: 86400,
  remaining_txt: "CRACKED BY DUC",
  license_exp: 4950060737,
  request_id: "bea819e56748bfbc"
});

$done({
  status: 200,
  body: body
});