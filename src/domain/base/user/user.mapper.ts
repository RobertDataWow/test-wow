import { User } from './user.domain';
import type { UserResponse } from './user.response';
import type { UserJson, UserJsonState, UserPg, UserPlain } from './user.type';

export function userFromPg(data: UserPg): User {
  const plain: UserPlain = {
    id: data.id,
    email: data.email,
    firstName: data.first_name,
    lastName: data.last_name,
    userStatus: data.user_status,
  };

  return new User(plain);
}

export function userFromPgWithState(data: UserPg): User {
  return userFromPg(data).setPgState(userToPg);
}

export function userFromPlain(data: UserPlain): User {
  const plain: UserPlain = {
    id: data.id,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    userStatus: data.userStatus,
  };

  return new User(plain);
}

export function userFromJson(data: UserJson): User {
  const plain: UserPlain = {
    id: data.id,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    userStatus: data.userStatus,
  };

  return new User(plain);
}

export function userToPg(data: User): UserPg {
  return {
    id: data.id,
    email: data.email,
    first_name: data.firstName,
    last_name: data.lastName,
    user_status: data.userStatus,
  };
}

export function userToPlain(data: User): UserPlain {
  return {
    id: data.id,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    userStatus: data.userStatus,
  };
}

export function userToResponse(data: User): UserResponse {
  return {
    id: data.id,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    fullName: data.getFullName(),
    userStatus: data.userStatus,
  };
}

export function userPgToResponse(data: UserPg): UserResponse {
  return {
    id: data.id,
    email: data.email,
    firstName: data.first_name,
    lastName: data.last_name,
    fullName: `${data.first_name} ${data.last_name}`,
    userStatus: data.user_status,
  };
}

export function userToJson(data: User): UserJson {
  return {
    id: data.id,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    userStatus: data.userStatus,
  };
}

export function userToJsonWithState(data: User): UserJsonState {
  return {
    state: data.pgState,
    data: userToJson(data),
  };
}
