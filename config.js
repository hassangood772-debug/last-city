// Everything that is yours goes here. Nothing in this file is secret: Firebase web keys are meant to be public,
// the rules in database.rules.json are what protects the data.
window.SITE = {
  name: 'Last City',
  tagline: 'Zombie Apocalypse',
  // Firebase console > Project settings > Your apps > Web app > Config
  firebase: { apiKey: 'AIzaSyAmfPEfmmkE5Cx6AktdHlfipItGyhCHkPM', authDomain: 'last-city-3a325.firebaseapp.com', databaseURL: 'https://last-city-3a325-default-rtdb.asia-southeast1.firebasedatabase.app', projectId: 'last-city-3a325', appId: '1:847775506928:web:5b23c5fe0910aed930fd35' },
  // Where the files are. GitHub Releases is free and allows .exe and .apk; Firebase Hosting on the free plan does not.
  files: {
    high: '',
    medium: '',
    low: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Windows_Light.zip',
    classic: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Windows_Classic.zip',
    linux: '',
    android: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Android.apk',
    androidLite: '',
    androidClassic: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Android_Classic.apk',
    play: 'play/'
  },
  // in megabytes, shown in the list
  sizes: { high: 137, medium: 137, low: 95, linux: 127, android: 91, androidLite: 117, classic: 63, androidClassic: 81 },
  // Google AdSense, once the account is approved: 'ca-pub-0000000000000000'
  adsense: '',
  contact: ''
};
