import { PrismaClient } from '@prisma/client';
import { fieldEncryptionExtension } from 'prisma-field-encryption';

const prisma = new PrismaClient();
let prismaClient: any;

if (process.env.NODE_ENV === 'production') {
	prismaClient = prisma.$extends(fieldEncryptionExtension());
} else {
	if (!(global as any).prismaClient) {
		(global as any).prismaClient = prisma.$extends(fieldEncryptionExtension());
	}
	prismaClient = (global as any).prismaClient;
}

export default prismaClient;
