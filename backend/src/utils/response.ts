import { Response } from 'express';

export function sendSuccess(res: Response, data: unknown) {
  return res.json({
    status: 'success',
    data,
  });
}
