import { Request, Response, NextFunction} from 'express'

export const handleMulterErrors = (error: Error, req: Request, res: Response, next: NextFunction) => {
    // Handle specific multer errors (like file size or type limits)
    return res.status(422).send({ error: error.message });
}