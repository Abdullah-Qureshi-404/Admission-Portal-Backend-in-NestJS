import multer from 'multer';
import B2 from 'backblaze-b2';
import { Request, Response } from 'express';
// export const multerStorage = diskStorage({
//   destination: './images',
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//     const ext = extname(file.originalname);
//     cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
//   },
// });

export const Storage = multer.memoryStorage();
export const upload = multer({ storage: multer.memoryStorage() });

const b2 = new B2({
  applicationKeyId: '005d1622de3d8d70000000002',
  applicationKey: 'K005fxUD9nwvwVOTcsAuWWan66KTftg',
});

export async function uploadImage(files: Express.Multer.File[]) {
  try {
    if (!files || files.length === 0) {
      throw new Error('No files provided');
    }

    await b2.authorize();

    const uploadUrlResponse = await b2.getUploadUrl({
      bucketId: '9d11c662425d7e539d880d17',
    });

    const uploadedFiles: { downloadUrl: string }[] = [];

    for (const file of files) {
      const cleanedName = file.originalname.replace(/\s/g, '');
      const fileName = `${Date.now()}-${cleanedName}`;
      const response = await b2.uploadFile({
        uploadUrl: uploadUrlResponse.data.uploadUrl,
        uploadAuthToken: uploadUrlResponse.data.authorizationToken,
        fileName,
        data: file.buffer,
      });

      const signedUrl = await b2.getDownloadAuthorization({
        bucketId: '9d11c662425d7e539d880d17',
        fileNamePrefix: response.data.fileName,
        validDurationInSeconds: 3600,
      });

      const URL = `https://f005.backblazeb2.com/file/Nest-Images/${response.data.fileName}?Authorization=${signedUrl.data.authorizationToken}`;

      uploadedFiles.push({
        downloadUrl: URL,
      });
    }

    return uploadedFiles;
  } catch (err) {
    console.error('Upload error:', err);
    throw new Error('Failed to upload image(s)');
  }
}
