// Stash Configuration
// Replace these with your Supabase project details

const CONFIG = {
  // Your Supabase project URL (from Project Settings > API)
  SUPABASE_URL: "https://cqkmtykaqbgfbqzwnmrl.supabase.co",

  // Your Supabase anon/public key (from Project Settings > API)
  SUPABASE_ANON_KEY: "sb_publishable_mRTBQXrH4EDaNW1Gb6V-wA_mqtPtpu3",

  // Your web app URL (after deploying to Vercel/Netlify)
  WEB_APP_URL: "https://your-stash-app.vercel.app",

  // Your user ID from Supabase (Authentication > Users)
  // For multi-user mode, this can be removed and auth will be required
  USER_ID: "7b0b1d07-dafa-4bf1-9f07-e02e0ada8795",
};

// Don't edit below this line
if (typeof module !== "undefined") {
  module.exports = CONFIG;
}
