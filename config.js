// Everything that is yours goes here. Nothing in this file is secret: Firebase web keys are meant to be public,
// the rules in database.rules.json are what protects the data.
window.SITE = {
  name: 'Last City',
  tagline: 'Zombie Apocalypse',
  // Firebase console > Project settings > Your apps > Web app > Config
  firebase: { apiKey: 'AIzaSyAmfPEfmmkE5Cx6AktdHlfipItGyhCHkPM', authDomain: 'last-city-3a325.firebaseapp.com', databaseURL: 'https://last-city-3a325-default-rtdb.asia-southeast1.firebasedatabase.app', projectId: 'last-city-3a325', appId: '1:847775506928:web:5b23c5fe0910aed930fd35' },
  // Where the files are. GitHub Releases is free and allows .exe and .apk; Firebase Hosting on the free plan does not.
  files: {
    high: ['https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Windows_High.zip.001', 'https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Windows_High.zip.002'],
    medium: ['https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Windows_Medium.zip.001', 'https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Windows_Medium.zip.002'],
    low: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Windows_Light.zip',
    classic: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Windows_Classic.zip',
    linux: ['https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Linux.zip.001', 'https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Linux.zip.002'],
    android: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Android.apk',
    androidLite: ['https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Android_Light.apk.001', 'https://raw.githubusercontent.com/hassangood772-debug/last-city/main/files/LastCity_Android_Light.apk.002'],
    androidClassic: 'https://github.com/hassangood772-debug/last-city/raw/main/files/LastCity_Android_Classic.apk',
    play: 'play/'
  },
  // in megabytes, shown in the list
  sizes: { high: 141, medium: 141, low: 99, linux: 131, android: 95, androidLite: 121, classic: 64, androidClassic: 82 },
  // Google AdSense. The code itself stands in the head of index.html and guide.html
  adsense: 'ca-pub-9015246651579049',
  // ads inside the browser game: true only after Google has accepted the account for "H5 Games Ads"
  gameAds: false,
  // true: Google test ads
  adsTest: false,
  // in-game billboards, up to 12 sponsors, { image: 'https://...' }, 1024x512 JPG or PNG under 2 MB.
  billboards: [],
  contact: ''
};
