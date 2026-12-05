/* American Home Goods shop settings.
   SUPABASE_ANON_KEY is the public "publishable" key: it is safe in the browser because row level security
   only lets the admin logins below change anything. Never put a service_role / secret key here.
   If the database cannot be reached, the shop still shows the starting products from assets/seed.json. */
window.AHG_CONFIG = {
  SUPABASE_URL: "https://ztmmsfrpkuldqmwghhoe.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_MZ6kS_QXGTk782-TBq_SPg_kuN5UNMt",
  ADMIN_EMAILS: ["admin@americanhomegoods.com", "gamkousa@gmail.com"],
  SITE_URL: "https://frecae-services.github.io/Profile/american-home-goods/",
  SUPPORT_WA: "256726978988",
  CLOUDINARY_CLOUD: "lgjllewt",
  CLOUDINARY_PRESET: "frecary",
  CLOUDINARY_FOLDER: "american-home-goods"
};
