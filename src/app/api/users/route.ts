import { NextRequest, NextResponse } from 'next/server';
import { fetchUsers } from '@/lib/users-api';

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const limit = Number(sp.get('limit') ?? '9');
  const skip = Number(sp.get('skip') ?? '0');
  const q = sp.get('q')?.trim() || undefined;

  try {
    const data = await fetchUsers({ limit, skip, q });
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Ошибка сервера' },
      { status: 500 },
    );
  }
}