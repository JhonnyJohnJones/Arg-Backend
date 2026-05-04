import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/database/prisma/prisma.service';
import type { RegisterDTO } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async login(
    email: string,
    password: string,
  ): Promise<{ access_token: string }> {
    const user = await this.prisma.users.findUnique({
      where: {
        email: email,
      },
      include: {
        user_roles: {
          include: {
            roles: true,
          },
        },
      },
    });

    if (!user || !user.password_hash || !user.user_roles[0]) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const correctPassword = await bcrypt.compare(password, user.password_hash);

    if (!correctPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    //const roleName = user.user_roles[0]?.roles?.name ?? 'xxxx';
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.user_roles[0].roles.name,
    };

    return {
      access_token: this.jwt.sign(payload),
    };
  }

  async register(body: RegisterDTO): Promise<boolean> {
    if (!this.validateNewPassword(body.password)) {
      throw Error();
    }

    const userExists = await this.prisma.users.findUnique({
      where: {
        email: body.email,
      },
    });

    if (userExists) {
      throw Error();
    }

    const password = await bcrypt.hash(body.password, 10);

    const newUser = await this.prisma.users.create({
      email: body.email,
      password_hash: password,
    });

    return true;
  }

  private validateNewPassword(password: string): boolean {
    if (password.length < 8) return false;
    return true;
  }
}
