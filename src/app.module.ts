import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth-module/auth.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { UserModule } from './modules/user-module/user/user.module';
import { AnimalModule } from './modules/animal-module/animal.module';
import { AdoptionModule } from './modules/adoption-module/adoption.module';


@Module({
  imports: [
    AuthModule,
    UserModule,
    AnimalModule,
    AdoptionModule,
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        auth: {
          user: process.env.EMAIL_LOGIN,
          pass: process.env.EMAIL_PASSWORD,
        },
      },
      defaults: {
        from: `"No Reply Pets"`,
      },
    }),
  ],
  
})
export class AppModule { }
