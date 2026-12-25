import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  // В текущем интерфейсе создание и редактирование реализованы модальными окнами.
  // Здесь закрыты возможные отдельные маршруты на случай их добавления.
  const isProtected =
    pathname === '/users/new' || /^\/users\/[^/]+\/edit$/.test(pathname);

  if (!isLoggedIn && isProtected) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico).*)'],
};