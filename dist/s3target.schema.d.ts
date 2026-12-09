import * as z from "zod";
export declare const S3TargetSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"S3Target">;
    content_type: z.ZodString;
    s3_uri: z.ZodString;
    s3_filename: z.ZodString;
    put_object_url: z.ZodURL;
    head_object_url: z.ZodOptional<z.ZodURL>;
    create_multipart_upload_url: z.ZodOptional<z.ZodURL>;
}, z.core.$strip>;
export type S3Target = z.infer<typeof S3TargetSchema>;
//# sourceMappingURL=s3target.schema.d.ts.map