import { uploadMarkDownPost } from "../../controller/uploadFile";
import { Request, Response } from "express";

describe("Controller test", () => {
  const res = {
    send: jest.fn(),
    status: jest.fn().mockReturnThis(),
  } as Partial<Response>;

  test("file not uploaded", () => {
    const req = {};

    uploadMarkDownPost(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith("No file uploaded.");
  });

  test("file uploaded", () => {
    const req = {
      file: { filename: "file" } as Express.Multer.File,
    } as Partial<Request>;

    uploadMarkDownPost(req as Request, res as Response);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(
      `File uploaded successfully: ${req.file!.filename}`,
    );
  });
});
