import { NextResponse } from 'next/server';
import path from 'path';
import { promises as fs } from 'fs';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { pickAllowedBlogFields, requireAdmin } from '@/lib/serverSecurity';

export async function GET(request: Request) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        await dbConnect();

        const dataFilePath = path.join(process.cwd(), 'data/blogs.json');

        let jsonData: unknown[] = [];
        try {
            const fileContent = await fs.readFile(dataFilePath, 'utf8');
            const parsed = JSON.parse(fileContent);
            jsonData = Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.warn("No blogs.json found or failed to read.", error);
            return NextResponse.json({ message: 'No local data found to migrate.' });
        }

        if (jsonData.length === 0) {
            return NextResponse.json({ message: 'No data in blogs.json.' });
        }

        let migratedCount = 0;
        let skippedCount = 0;

        for (const item of jsonData) {
            const raw = item as Record<string, unknown>;
            const id = typeof raw?.id === 'number' && Number.isSafeInteger(raw.id) && raw.id > 0 ? raw.id : null;
            if (!id) {
                skippedCount++;
                continue;
            }
            const exists = await Blog.findOne({ id });
            if (!exists) {
                const clean = pickAllowedBlogFields(raw);
                if (clean.title) {
                    await Blog.create({ ...clean, id });
                    migratedCount++;
                } else {
                    skippedCount++;
                }
            } else {
                skippedCount++;
            }
        }

        return NextResponse.json({
            message: 'Migration complete',
            migrated: migratedCount,
            skipped: skippedCount,
        });
    } catch (error) {
        console.error("Migration failed:", error);
        return NextResponse.json({ error: 'Migration failed' }, { status: 500 });
    }
}
