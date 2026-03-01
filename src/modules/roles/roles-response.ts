import { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  create: {
    success: 'Role created successfully',
    alreadyExists: 'Role with this name already exists',
    unableToCreate: 'Unable to create role',
  },
};
