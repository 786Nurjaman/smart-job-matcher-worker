import { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  create: {
    success: 'User added',
    alreadyRegistered: 'Email or phone has already been registered with a user',
    workspaceNotFound: 'Workspace not found',
    unableToCreate: 'Unable to create user',
  },

  profile: {
    success: 'User fetched',
    notFound: 'User not exists',
  },

  updateProfile: {
    success: 'Profile updated successfully',
    alreadyExists: 'Email or phone already exists',
    notFound: 'User not exists',
  },

  update: {
    success: 'User updated successfully',
    notPermitted: 'You are not permitted to update this user',
    alreadyExists: 'Email or phone already exists',
    notFound: 'User not exists',
  },

  delete: {
    success: 'User deleted successfully',
    notFound: 'User not exists',
    alreadyDeleted: 'User already deleted',
  },
};
