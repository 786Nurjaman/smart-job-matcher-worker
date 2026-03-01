import {
  Controller,
  UseGuards,
  Post,
  UseInterceptors,
  UploadedFile,
  ParseFilePipeBuilder,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UploadImageDocs } from './files.controller.docs';
import { FilesService } from './files.service';

@UseGuards(JwtAuthGuard)
@ApiBearerAuth('access-token')
@ApiTags('Files')
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload-image')
  @UseInterceptors(FileInterceptor('file'))
  @ApiBearerAuth('access-token')
  @ApiConsumes('multipart/form-data')
  @ApiOperation(UploadImageDocs.operation)
  @ApiBody(UploadImageDocs.body)
  @ApiResponse(UploadImageDocs.responses.success)
  @ApiResponse(UploadImageDocs.responses.unauthorized)
  @ApiResponse(UploadImageDocs.responses.validationError)
  @ApiResponse(UploadImageDocs.responses.unsupportedMediaType)
  @ApiResponse(UploadImageDocs.responses.serverError)
  async uploadImage(
    @UploadedFile(
      new ParseFilePipeBuilder()
        .addMaxSizeValidator({ maxSize: 5 * 1024 * 1024 })
        .addFileTypeValidator({ fileType: /(jpg|jpeg|png|webp)$/ })
        .build({
          errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
        })
    )
    file: Express.Multer.File
  ): Promise<object> {
    return this.filesService.uploadImage(file);
  }
}
