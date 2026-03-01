import { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  create: {
    success: 'Permission created successfully',
    alreadyExists: 'Permission with this name already exists in this module',
    unableToCreate: 'Unable to create permission',
    projectModuleNotFound: 'Project module not found',
  },
};
