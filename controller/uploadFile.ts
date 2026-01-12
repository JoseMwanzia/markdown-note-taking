import { Request, Response } from "express";

export const uploadMarkDownPost = (req: Request, res: Response<string>): Response => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  return res.status(200).send(`File uploaded successfully: ${req.file.filename}`);
}