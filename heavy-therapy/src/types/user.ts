export type RoleName = 'user' | 'admin' | 'superadmin';
export type AuthUser = { id:string; name?:string|null; email:string; phone?:string|null; role:RoleName; emailVerified?:Date|null; phoneVerifiedAt?:Date|null };
