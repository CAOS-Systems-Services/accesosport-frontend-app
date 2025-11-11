export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly roles: string[],
    public readonly token: string
  ) {}

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }

  isOrganizer(): boolean {
    return this.hasRole('ROLE_ORGANIZER');
  }
}
