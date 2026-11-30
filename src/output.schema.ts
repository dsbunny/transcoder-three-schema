// vim: tabstop=8 softtabstop=0 noexpandtab shiftwidth=8 nosmarttab

import * as z from "zod";
import { transcoderThreeRegistry } from './registry.js';
import { FileStatAndChecksumsSchema } from "@dsbunny/metadata-schema";
import { S3TargetSchema } from "./s3target.schema.js";

export const TranscoderThreeFilterSchema = z.object({
        '@type': z.literal('TranscoderThreeFilter')
                .describe('Type of the Transcoder THREE output filter'),
        // Parameters follow CanvasRenderingContext2D.drawImage(): the source
        // rectangle (sx, sy, sWidth, sHeight) is cropped from the input and
        // scaled into the destination rectangle (dx, dy, dWidth, dHeight).
        sx: z.number().int().min(0).max(16384).optional()
                .describe('X offset of the source crop in pixels, default 0'),
        sy: z.number().int().min(0).max(16384).optional()
                .describe('Y offset of the source crop in pixels, default 0'),
        sWidth: z.number().int().min(2).max(16384)
                .describe('Width of the source crop in pixels'),
        sHeight: z.number().int().min(2).max(16384)
                .describe('Height of the source crop in pixels'),
        dx: z.number().int().min(0).max(16384).optional()
                .describe('X offset of the destination in pixels, default 0'),
        dy: z.number().int().min(0).max(16384).optional()
                .describe('Y offset of the destination in pixels, default 0'),
        dWidth: z.number().int().min(2).max(16384)
                .describe('Width of the destination in pixels'),
        dHeight: z.number().int().min(2).max(16384)
                .describe('Height of the destination in pixels'),
}).register(transcoderThreeRegistry, {
	id: 'TranscoderThreeFilterSchema',
	description: 'Filter to apply to the output',
});
export type TranscoderThreeFilter = z.infer<typeof TranscoderThreeFilterSchema>;

export const TranscoderThreeImageOutputSchema = z.object({
        '@type': z.literal('TranscoderThreeImageOutput')
                .describe('Type of the Transcoder THREE image output'),
        s3_target: S3TargetSchema
                .describe('Output image target'),
        mime_type: z.literal('image'),
        mime_subtype: z.enum(['png', 'jpeg', 'webp', 'avif'])
                .describe('Mime subtype of the output image'),
        width: z.number().min(16).max(16384)
                .describe('Width of the output image in pixels'),
        height: z.number().min(16).max(16384)
                .describe('Height of the output image in pixels'),
        filters: z.array(TranscoderThreeFilterSchema).max(16)
                .describe('Array of filters to apply to the output image'),
}).register(transcoderThreeRegistry, {
	id: 'TranscoderThreeImageOutputSchema',
	description: 'Output of the job',
});
export type TranscoderThreeImageOutput = z.infer<typeof TranscoderThreeImageOutputSchema>;

export const TranscoderThreeVideoOutputSchema = z.object({
        '@type': z.literal('TranscoderThreeVideoOutput')
                .describe('Type of the Transcoder THREE video output'),
        s3_target: S3TargetSchema
                .describe('Output video target'),
        mime_type: z.literal('video'),
        mime_subtype: z.enum(['mp4', 'webm'])
                .describe('Mime subtype of the output video'),
        video_codec: z.string().min(3).max(512)
                .describe('The RFC-6381 codec of the output video'),
        audio_codec: z.string().min(3).max(512)
                .describe('The RFC-6381 codec of the output audio'),
        audio_channels: z.enum(['mono', 'stereo'])
                .describe('The channel layout of the output audio'),
        width: z.number().min(16).max(16384)
                .describe('Width of the output video in pixels'),
        height: z.number().min(16).max(16384)
                .describe('Height of the output video in pixels'),
        frame_rate: z.number().min(1).max(240)
                .describe('Frame rate of the output video in frames per second'),
        filters: z.array(TranscoderThreeFilterSchema).min(0).max(16).optional()
                .describe('Array of filters to apply to the output video'),
}).register(transcoderThreeRegistry, {
	id: 'TranscoderThreeVideoOutputSchema',
	description: 'Output of the job',
});
export type TranscoderThreeVideoOutput = z.infer<typeof TranscoderThreeVideoOutputSchema>;

export const TranscoderThreeOutputSchema = z.object({
        '@type': z.literal('TranscoderThreeOutput')
                .describe('Type of the Transcoder THREE output'),
        file: FileStatAndChecksumsSchema,
}).register(transcoderThreeRegistry, {
	id: 'TranscoderThreeOutputSchema',
	description: 'Output of the job',
});
export type TranscoderThreeOutput = z.infer<typeof TranscoderThreeOutputSchema>;
