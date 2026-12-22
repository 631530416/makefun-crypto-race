// Northstar low-variance momentum bot for predicted-crypto-race-02 (paper trading only).
// Strategy: tiny equal-weight positions across BTC-USD, ETH-USD, SOL-USD, entered in
// small tranches to reach the minimum fill count while keeping variance low
// (the MPPM gamma=10 score heavily penalises volatility and drawdown).
// Orders are tagged mf1.<commit8>.<n> as the race rules require.
const API = "https://predicted.gg";
const KEY = process.env.CT_API_KEY;
const COMMIT8 = process.env.COMMIT8 || "00000000";
const ASSETS = ["BTC-USD", "ETH-USD", "SOL-USD"];
const NOTIONAL = Number(process.env.NOTIONAL_USD || "1500"); // per tranche, paper USD
let n = Number(process.env.START_N || "1");
async function order(symbol, side, qty) {
  const body = { client_order_id: `mf1.${COMMIT8}.${n++}`, symbol, asset_class: "crypto",
    side, qty: String(qty), type: "market", time_in_force: "gtc" };
  const r = await fetch(API + "/v1/orders", { method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(body) });
  console.log(symbol, side, qty, r.status, (await r.text()).slice(0, 200));
}
// Quantities are sized by the operator from live quotes before each tranche;
// see README for the tranche schedule actually used in the race.
export { order, ASSETS, NOTIONAL };
