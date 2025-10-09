import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { App } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

export const FIRESTORE_PROVIDER = 'FIRESTORE';
export const FIREBASE_APP_PROVIDER = 'FIREBASE_APP';

const firebaseProvider = {
  provide: 'FIREBASE_APP',
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const firebaseConfig = {
      type: configService.get<string>('TYPE'),
      projectId: configService.get<string>('PROJECT_ID'),
      privateKeyId: configService.get<string>('PRIVATE_KEY_ID'),
      privateKey: configService
        .get<string>('PRIVATE_KEY')!
        .replace(/\\n/g, '\n'),
      clientEmail: configService.get<string>('CLIENT_EMAIL'),
      clientId: configService.get<string>('CLIENT_ID'),
      authUri: configService.get<string>('AUTH_URI'),
      tokenUri: configService.get<string>('TOKEN_URI'),
      authProviderX509CertUrl: configService.get<string>('AUTH_CERT_URL'),
      clientC509CertUrl: configService.get<string>('CLIENT_CERT_URL'),
      universeDomain: configService.get<string>('UNIVERSAL_DOMAIN'),
    } as admin.ServiceAccount;

    return admin.initializeApp({
      credential: admin.credential.cert(firebaseConfig),
      storageBucket: `${firebaseConfig.projectId}.firebasestorage.app`,
    });
  },
};

const firestoreProvider = {
  provide: FIRESTORE_PROVIDER,
  inject: [FIREBASE_APP_PROVIDER],
  useFactory: (app: App) => getFirestore(app),
};

@Module({
  imports: [ConfigModule],
  providers: [firebaseProvider, firestoreProvider],
  exports: [firebaseProvider, firestoreProvider],
})
export class FirebaseModule {}
