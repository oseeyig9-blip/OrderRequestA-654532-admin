import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/utils';
import { db } from './database/db';
 
export async function proxy(request: NextRequest) {
  const session = request.cookies.get("session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL('/sign-in', request.url))
  }
  
  try {
    const validToken = verifyToken(session)
    const { rows } = await db.query("SELECT id FROM admins WHERE id = $1", [validToken])

    if (!rows[0].id) {
      throw Error
    }
    
    return NextResponse.next();
  } catch (error) {
    return NextResponse.redirect(new URL('/sign-in', request.url))
  }
}
 
export const config = {
  matcher: "/"
}