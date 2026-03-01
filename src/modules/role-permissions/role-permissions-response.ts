import { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  create: {
    success: 'Role permissions created successfully',
    roleNotFound: 'Role not found',
    permissionNotFound: 'One or more permissions not found',
    unableToCreate: 'Unable to create role permissions',
  },
};
