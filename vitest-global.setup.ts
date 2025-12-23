import { mockTestAccount } from '@domain/base/account/account.factory';
import { accountToPg } from '@domain/base/account/account.mapper';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { PostgreSqlContainer } from '@testcontainers/postgresql';
import 'tsconfig-paths/register';
import type { TestProject } from 'vitest/node';

import { KYSELY, runMigrations } from '@infra/db/db.common';
import { MainDb } from '@infra/db/db.main';
import { DBModule } from '@infra/db/db.module';

import { getConfigOptions } from '@shared/common/common.dotenv';

@Module({
  imports: [ConfigModule.forRoot(getConfigOptions()), DBModule],
})
class SetupModule {}

async function setupAppState() {
  const app = await NestFactory.create(SetupModule);
  await app.init();

  app.enableShutdownHooks();

  await runMigrations(app.get(KYSELY));

  await app
    .get(MainDb)
    .write.insertInto('users')
    .values(accountToPg(mockTestAccount()))
    .execute();

  await app.close();
}

export default async function setup(_project: TestProject) {
  process.env.TESTCONTAINERS_HOST_OVERRIDE = '127.0.0.1';
  const pgContainer = await new PostgreSqlContainer('postgres:15').start();

  process.env.DATABASE_URL = pgContainer.getConnectionUri();
  globalThis.pgContainer = pgContainer;

  await setupAppState();
}

export async function teardown() {
  if (globalThis.pgContainer) {
    await globalThis.pgContainer.stop();
  }
}
