# Changelog
## v5.0.5
- Add optional multipart creation and HeadObject URLs to output targets.
- Rename output target `url` to `put_object_url` (breaking change).

## v4.0.4
- Convert query and path parameters to follow snake_case.
- Remove deprecated schemas.
- Add `/api/v1/ping` endpoint for connection testing.
- Add support for _KTX2_ ingestion.
- Clamp output parameters to encoder safe values.
- Flatten transcoder filter parameters to enable crop & scale.

## v3.0.3
- Add `@type` fields to all schemas to enable discovery.

## v2.1.2
- Add `id` _ZOD_ metadata for schemas.
- Register _ZOD_ schemas with `transcoderThreeRegistry` to avoid overlap with other transcoding services.
- Migrate to `@dsbunny/net-schema` for common URI schema.

## v2.0.1
- Split schema definitions to separate Schema suffix to resolve vsCode and tooling confusion.

## v1.0.0
- Initial release.
