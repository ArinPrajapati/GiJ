export interface FileInfoOptions {
  id: string;
  filename: string;
  sizeBytes: number;
  purpose: string;
  createdAt?: Date;
}

export class FileInfo {
  public readonly id: string;
  public readonly filename: string;
  public readonly sizeBytes: number;
  public readonly purpose: string;
  public readonly createdAt: Date;

  constructor(options: FileInfoOptions) {
    this.id = options.id;
    this.filename = options.filename;
    this.sizeBytes = options.sizeBytes;
    this.purpose = options.purpose;
    this.createdAt = options.createdAt ?? new Date();
  }
}

export interface UploadedFileOptions {
  id: string;
  filename: string;
  purpose: string;
}

export class UploadedFile {
  public readonly id: string;
  public readonly filename: string;
  public readonly purpose: string;

  constructor(options: UploadedFileOptions) {
    this.id = options.id;
    this.filename = options.filename;
    this.purpose = options.purpose;
  }
}
