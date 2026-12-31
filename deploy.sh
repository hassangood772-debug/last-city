#!/bin/bash
# Puts the website online. Run it in the Cloud Shell of the Firebase console, where you are already signed in.
cd "$(dirname "$0")" || exit 1
P=last-city-3a325
echo "Website upload ho rahi hai..."
if ! firebase deploy --only hosting,database --project $P --non-interactive; then
  echo
  echo "Google sign in chahiye. Neeche wala link kholein, wohi Gmail chunein, code yahan paste karein."
  firebase login --reauth --no-localhost && firebase deploy --only hosting,database --project $P --non-interactive || { echo; echo "NAHI HUA. Is poori screen ka screenshot bhej dein."; exit 1; }
fi
echo
echo "HO GAYA!  Aap ki site: https://$P.web.app"
