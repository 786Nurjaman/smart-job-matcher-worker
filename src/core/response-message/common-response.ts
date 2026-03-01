import { IResponseMessage } from '../interfaces';

export const responseMessage: IResponseMessage = {
  uploadObjectToS3: {
    success: 'File uploaded',
    invalidFormat: 'File format is invalid',
    invalidSize: 'File size must be within',
    invalidExtension: 'Extensions not allowed:',
    failed: 'Unable to upload',
  },

  validateWorkspacePermission: {
    notPermitted: 'You do not have permission to access this workspace',
  },

  connectMarketplaces: {
    success: 'Marketplaces connected',
    alreadyExistsConnected: 'Marketplace already connected',
    error: 'Failed to connect to marketplace',
  },
};
