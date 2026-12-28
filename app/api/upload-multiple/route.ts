import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { requireAdmin, validateImageBuffer } from '@/lib/serverSecurity';

const MAX_FILES_PER_REQUEST = 15;

export async function POST(request: Request) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        const formData = await request.formData();
        const rawFiles = formData.getAll('file');
        const files = rawFiles.filter((f): f is File => f instanceof File);

        if (files.length === 0) {
            return NextResponse.json({ error: 'No files uploaded' }, { status: 400 });
        }
        if (files.length > MAX_FILES_PER_REQUEST) {
            return NextResponse.json(
                { error: `Maximum ${MAX_FILES_PER_REQUEST} files allowed per upload.` },
                { status: 400 }
            );
        }

        const buffers: { file: File; buffer: Buffer }[] = [];
        for (const file of files) {
            const buffer = Buffer.from(await file.arrayBuffer());
            const validation = validateImageBuffer(file, buffer);
            if (!validation.valid) {
                return NextResponse.json({ error: validation.error }, { status: 400 });
            }
            buffers.push({ file, buffer });
        }

        const urls = await Promise.all(
            buffers.map(
                ({ buffer }) =>
                    new Promise<string>((resolve, reject) => {
                        cloudinary.uploader.upload_stream(
                            {
                                resource_type: 'image',
                                folder: 'tarkai-blogs',
                                allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
                            },
                            (error, result) => {
                                if (error || !result?.secure_url) reject(error || new Error('Upload failed'));
                                else resolve(result.secure_url);
                            }
                        ).end(buffer);
                    })
            )
        );

        return NextResponse.json({ urls }, { status: 201 });
    } catch (error) {
        console.error('Error uploading files:', error);
        return NextResponse.json({ error: 'Failed to upload files' }, { status: 500 });
    }
}
