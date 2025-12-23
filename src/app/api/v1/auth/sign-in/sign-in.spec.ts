import { mockAccount } from '@domain/base/account/account.factory';
import { mockSession } from '@domain/base/session/session.factory';
import { TestingModule } from '@nestjs/testing';

import { createBackendTestingModule } from '@infra/test/test-util/test-util.common';

import { AuthV1Module } from '../auth.v1.module';
import { SignInCommand } from './sign-in.command';

describe('SignInCommand', () => {
  let command: SignInCommand;
  let module: TestingModule;

  beforeAll(async () => {
    module = await createBackendTestingModule(AuthV1Module).compile();
    command = module.get(SignInCommand);
  });

  afterAll(async () => {
    await module.close();
  });

  describe('exec', () => {
    it('works', async () => {
      // arrange
      const mockDomain = mockAccount({
        lastSignedInAt: null,
        password: 'test',
        username: 'test@example.com',
      });

      vi.spyOn(command, 'find').mockResolvedValueOnce(mockDomain);
      vi.spyOn(command, 'save').mockResolvedValueOnce();
      vi.spyOn(
        command['domainEventQueue'],
        'addJobSample',
      ).mockResolvedValueOnce(undefined as never);
      vi.spyOn(command['sessionService'], 'newSession').mockReturnValueOnce({
        session: mockSession(),
        token: 'token',
      });

      // act
      await command.exec({
        username: 'test@example.com',
        password: 'test',
      });

      expect(command.save).toHaveBeenCalledWith(
        expect.objectContaining({
          user: expect.objectContaining({ lastSignedInAt: expect.any(Date) }),
        }),
      );
    });
  });
});
