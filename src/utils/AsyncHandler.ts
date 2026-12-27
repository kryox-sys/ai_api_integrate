import type { Request, Response, NextFunction, RequestHandler } from "express"

type asyncHandler = (
    req: Request,
    res: Response,
    next: NextFunction
) => Promise<any> | any

export const asyncHandler = (fn : asyncHandler) => (req : Request , res : Response , next : NextFunction) => {
  try {
    Promise.resolve(fn(req , res , next).catch(next))
  } catch (error) {
    if(error instanceof Error) {
        console.log(error.message)
    }
    next(error)
  }
}

