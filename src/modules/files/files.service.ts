import {
  Injectable,
  NotAcceptableException,
} from '@nestjs/common';

import { ResponseHelper } from '../../core/helpers';

import { responseMessage } from './files-response';

@Injectable()
export class FilesService {
  async uploadImage(file: Express.Multer.File): Promise<object> {
    try {
      const mimetype = file.mimetype.trim();
      const notAllowedExtensions = [
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/heif',
      ];
      if (!notAllowedExtensions.includes(mimetype)) {
        throw new NotAcceptableException(
          responseMessage.uploadImage.invalidType
        );
      }

      return {
        imageUrl: null,
        uploadedFileName:null,
        message: responseMessage.uploadImage.success,
      };
    } catch (error) {
      // throw the error to the response helper
      ResponseHelper.throwError(error);
    }
  }
}
