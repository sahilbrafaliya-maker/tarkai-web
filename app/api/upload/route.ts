import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';
import { requireAdmin, validateImageBuffer } from '@/lib/serverSecurity';

export async function POST(request: Request) {
    const authError = requireAdmin(request);
    if (authError) return authError;

    try {
        const formData = await request.formData();
        const file = formData.get('file');

        if (!(file instanceof File)) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const validation = validateImageBuffer(file, buffer);
        if (!validation.valid) {
            return NextResponse.json({ error: validation.error }, { status: 400 });
        }

        const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    resource_type: 'image',
                    folder: 'tarkai-blogs',
                    allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
                },
                (error, result) => {
                    if (error || !result?.secure_url) reject(error || new Error('Upload failed'));
                    else resolve({ secure_url: result.secure_url });
                }
            ).end(buffer);
        });

        return NextResponse.json({ url: uploadResult.secure_url }, { status: 201 });
    } catch (error) {
        console.error('Error uploading file:', error);
        return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
    }
}
