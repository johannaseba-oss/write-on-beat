// Write on Beat: Verbindung zu deinem Supabase-Projekt.
// Beide Werte findest du im Supabase-Dashboard unter
// Project Settings -> API (bzw. "Data API" / "API Keys").
// Der "anon"/"publishable" Schlüssel darf öffentlich sein: geschützt wird über die Regeln in supabase-setup.sql.
// NIEMALS hier den "service_role"/"secret" Schlüssel eintragen.
window.WOB_CONFIG = {
  url: 'https://mwdrqqxxcbnyeqnqvbmh.supabase.co',
  anonKey: 'sb_publishable_aIH-g5_3oQE7rPM1j0Uy0Q_HB-MmoEG',
  allowedEmail: ''   // bleibt leer: die Sperre für fremde E-Mails steckt in Supabase (supabase-setup.sql)
};
