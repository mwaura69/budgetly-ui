import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { verifyCredentials } from '../../authentication/authApiRoutes';

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: 'Email', type: 'text', placeholder: 'username@letsplay.com' },
                password: { label: 'Password', type: 'password' },
            },
            async authorize(credentials, req) {
                if (!credentials?.username || !credentials?.password) {
                    console.error("Missing username or password");
                    return null;
                }
                try {
                    const response = await verifyCredentials({
                        username: credentials.username,
                        password: credentials.password
                    });

                    const user = response?.data?.user;
                    const token = response?.data?.accessToken;

                    if (!user || !token) {
                        console.error("Invalid credentials - missing user or token");
                        return null;
                    }

                    return {
                        id: user.id,
                        name: `${user.firstName} ${user.lastName}`,
                        userId: user.id,
                        email: user.email,
                        token,
                        expiryDate: response.data.expiry,
                        role: user.role?.name,
                        permissions: user.permissions,
                        organization: user.organization?.name,
                        organizationId: user.organization?.id,
                    };
                } catch (error: any) {
                    console.error("Authorization error:", error);
                    return null;
                }
            },
        }),
    ],
    pages: {
        signIn: "/login",
        error: "/login",
    },
    callbacks: {
        async jwt({ token, user }: { token: any; user: any }) {
            if (user) {
                token.name = user.name;
                token.userId = user.userId;
                token.email = user.email;
                token.token = user.token;
                token.expiryDate = user.expiryDate;
                token.role = user.role;
                token.permissions = user.permissions;
                token.organization = user.organization;
                token.organizationId = user.organizationId;
            }
            return token;
        },
        async session({ session, token }: { session: any; token: any }) {
            if (token) {
                session.user = {
                    ...session.user,
                    name: token.name,
                    email: token.email,
                };
                session.accessToken = token.token;
                session.expires = token.expiryDate as string;
                session.userId = token.userId;
                session.role = token.role;
                session.permissions = token.permissions;
                session.organization = token.organization;
                session.organizationId = token.organizationId;
            }
            return session;
        },
    },
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60,
    },
    secret: process.env.NEXTAUTH_SECRET,
};