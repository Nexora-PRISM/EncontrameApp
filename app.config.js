/**
 * Config Expo com suporte a env (API key do Google Maps no build nativo).
 * Mantém o conteúdo de app.json e acrescenta o plugin do react-native-maps.
 */
const fs = require('fs');
const path = require('path');

const appJson = require('./app.json');

/** Preenche process.env a partir de arquivos locais sem sobrescrever o ambiente da máquina. */
function applyEnvFile(fileName) {
  const file = path.join(__dirname, fileName);
  if (!fs.existsSync(file)) {
    return;
  }

  for (const raw of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) {
      continue;
    }

    const eq = line.indexOf('=');
    if (eq <= 0) {
      continue;
    }

    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined || process.env[key] === '') {
      process.env[key] = value;
    }
  }
}

applyEnvFile('.env');
applyEnvFile('.env.local');

/**
 * Firebase (push no Android). No EAS, use a variável de arquivo GOOGLE_SERVICES_JSON;
 * localmente, o google-services.json na raiz. Sem nenhum dos dois, o build sai sem push remoto.
 */
const googleServicesFile =
  process.env.GOOGLE_SERVICES_JSON ||
  (fs.existsSync(path.join(__dirname, 'google-services.json')) ? './google-services.json' : undefined);

/** @type {import('expo/config').ExpoConfig} */
const config = {
  ...appJson.expo,
  android: {
    ...appJson.expo.android,
    ...(googleServicesFile ? { googleServicesFile } : {}),
  },
  plugins: [
    ...(appJson.expo.plugins ?? []),
    [
      'react-native-google-mobile-ads',
      {
        androidAppId:
          process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_ID ||
          'ca-app-pub-3940256099942544~3347511713',
        iosAppId:
          process.env.EXPO_PUBLIC_ADMOB_IOS_APP_ID || 'ca-app-pub-3940256099942544~1458002511',
        delayAppMeasurementInit: true,
        userTrackingUsageDescription:
          'O identificador de publicidade é usado para mostrar anúncios. Você pode recusar e continuar usando o Encontra-me.',
      },
    ],
    [
      'expo-tracking-transparency',
      {
        userTrackingPermission:
          'O identificador de publicidade é usado para mostrar anúncios. Você pode recusar e continuar usando o Encontra-me.',
      },
    ],
    [
      'react-native-maps',
      {
        androidGoogleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY ?? '',
      },
    ],
    'expo-sqlite',
  ],
  extra: {
    ...appJson.expo.extra,
    eas: {
      ...appJson.expo.extra?.eas,
      projectId: '27a85005-d936-4e6e-b952-8ddaebea8da1',
    },
  },
};

module.exports = { expo: config };
