import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    const issuer = configService.get<string>(
        'KEYCLOAK_ISSUER_URL',
        'http://keycloak:8080/realms/service-app-realm',
    );

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `${issuer}/protocol/openid-connect/certs`,
      }),
      issuer: issuer,
      algorithms: ['RS256'],
    });
  }

  async validate(payload: any) {
    // Map Keycloak roles to a format usable by RolesGuard
    const roles = payload.realm_access?.roles || [];

    return {
      userId: payload.sub,
      username: payload.preferred_username,
      email: payload.email,
      roles: roles,
    };
  }
}