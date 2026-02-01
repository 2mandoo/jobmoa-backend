import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import {
  SentryGlobalFilter,
  SentryModule as NestSentryModule,
} from '@sentry/nestjs/setup';

@Module({
  imports: [NestSentryModule.forRoot()],
  providers: [
    {
      provide: APP_FILTER,
      useClass: SentryGlobalFilter,
    },
  ],
})
export class SentryModule {}
