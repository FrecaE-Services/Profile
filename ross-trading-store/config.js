/* Ross Trading Store public Supabase settings.
   The publishable key is safe in the browser: row level security only lets the
   Ross admin account change products, settings, and images. Never put a
   service_role or secret key here. */
window.ROSS_CONFIG = {
  SUPABASE_URL: "https://ztmmsfrpkuldqmwghhoe.supabase.co",
  SUPABASE_KEY: "sb_publishable_MZ6kS_QXGTk782-TBq_SPg_kuN5UNMt",
  ADMIN_USER_ID: "db6a2c2b-4a7f-421f-ac51-b2412fdc50d5",
  SHOP: "ross-trading-store",
  BUCKET: "ross-product-images",
  MAX_IMAGE_BYTES: 5 * 1024 * 1024,
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"]
};
