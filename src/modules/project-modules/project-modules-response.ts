import { IResponseMessage } from '../../core/interfaces';

export const responseMessage: IResponseMessage = {
  create: {
    success: 'Project module created successfully',
    alreadyExists: 'Project module with this name already exists',
    unableToCreate: 'Unable to create project module',
    parentNotFound: 'Parent module not found',
  },
};
