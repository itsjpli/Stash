// Stash Configuration
// Replace these with your Supabase project details

const CONFIG = {
  // Your Supabase project URL (from Project Settings > API)
  SUPABASE_URL: "https://cqkmtykaqbgfbqzwnmrl.supabase.co",

  // Your Supabase anon/public key (from Project Settings > API)
  SUPABASE_ANON_KEY: "sb_publishable_mRTBQXrH4EDaNW1Gb6V-wA_mqtPtpu3",

  // Your web app URL (after deploying to Vercel/Netlify)
  WEB_APP_URL: "https://stash-rho-inky.vercel.app/",

  // Your user ID from Supabase (Authentication > Users)
  // For multi-user mode, this can be removed and auth will be required
  USER_ID: "d7206bbf-2cef-47de-9d69-446be7a2ca99",
};

// Don't edit below this line
if (typeof module !== "undefined") {
  module.exports = CONFIG;
}
