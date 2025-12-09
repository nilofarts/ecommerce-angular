import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { tap } from 'rxjs/operators';

export const apiInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  // Add API base URL if not already present
  const apiReq = req.url.startsWith('http') 
    ? req 
    : req.clone({ url: `http://localhost:3000${req.url}` });

  console.log(`API Request: ${apiReq.method} ${apiReq.url}`);

  return next(apiReq).pipe(
    tap({
      next: (response) => console.log(`API Response: ${apiReq.url}`, response),
      error: (error) => console.error(`API Error: ${apiReq.url}`, error)
    })
  );
};

