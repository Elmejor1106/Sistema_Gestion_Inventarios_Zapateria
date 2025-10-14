import { NextRequest, NextResponse } from 'next/server';

const users = [
  { email: 'admin@example.com', password: 'admin123', role: 'Administrador' },
  { email: 'employee@example.com', password: 'employee123', role: 'Empleado' },
  { email: 'client@example.com', password: 'client123', role: 'Cliente' },
];

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 401 });
  }

  return NextResponse.json({ token: 'fake-jwt-token', role: user.role });
}

export async function GET(req: NextRequest) {
  const token = req.headers.get('Authorization');

  if (token !== 'Bearer fake-jwt-token') {
    return NextResponse.json({ error: 'Token inválido' }, { status: 401 });
  }

  return NextResponse.json({ message: 'Token válido' });
}