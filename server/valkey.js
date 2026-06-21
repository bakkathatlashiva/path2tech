const Valkey = require("iovalkey");

let valkey = null;
let isConnected = false;

const valkeyUrl = process.env.VALKEY_URL || "valkey://localhost:6379";

try {
  console.log(`Connecting to Valkey at: ${valkeyUrl}`);
  valkey = new Valkey(valkeyUrl, {
    maxRetriesPerRequest: 1,
    retryStrategy(times) {
      if (times > 3) {
        // Stop reconnecting to prevent log spam if Valkey isn't installed/running
        return null;
      }
      return 5000; // Retry connection after 5 seconds
    }
  });

  valkey.on("connect", () => {
    isConnected = true;
    console.log("Valkey: Connected successfully!");
  });

  valkey.on("ready", () => {
    isConnected = true;
  });

  valkey.on("error", (err) => {
    isConnected = false;
    console.warn(`Valkey: Offline (${err.message}). Caching is disabled, falling back to direct operations.`);
  });

  valkey.on("end", () => {
    isConnected = false;
  });
} catch (e) {
  console.warn("Valkey: Client initialization failed. Caching is disabled.", e.message);
}

/**
 * Get value from Valkey cache
 * @param {string} key
 * @returns {Promise<any|null>}
 */
async function get(key) {
  if (!valkey || !isConnected) return null;
  try {
    const data = await valkey.get(key);
    if (!data) return null;
    return JSON.parse(data);
  } catch (e) {
    console.error("Valkey get error:", e.message);
    return null;
  }
}

/**
 * Set value in Valkey cache with TTL
 * @param {string} key
 * @param {any} value
 * @param {number} ttlSeconds Default is 3600 (1 hour)
 * @returns {Promise<boolean>}
 */
async function set(key, value, ttlSeconds = 3600) {
  if (!valkey || !isConnected) return false;
  try {
    const stringified = JSON.stringify(value);
    if (ttlSeconds > 0) {
      await valkey.set(key, stringified, "EX", ttlSeconds);
    } else {
      await valkey.set(key, stringified);
    }
    return true;
  } catch (e) {
    console.error("Valkey set error:", e.message);
    return false;
  }
}

/**
 * Delete key from Valkey cache
 * @param {string} key
 * @returns {Promise<boolean>}
 */
async function del(key) {
  if (!valkey || !isConnected) return false;
  try {
    await valkey.del(key);
    return true;
  } catch (e) {
    console.error("Valkey del error:", e.message);
    return false;
  }
}

module.exports = {
  get,
  set,
  del,
  client: valkey,
  getIsConnected: () => isConnected,
};
