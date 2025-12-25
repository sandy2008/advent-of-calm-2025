# CALM Standards

## What Standards Are
Standards extend CALM using JSON Schema `allOf` composition. They add organization-specific requirements without modifying the core CALM schema.

## Company Node Standard
The node standard requires:
- `costCenter`: must match `CC-` followed by 4 digits
- `owner`: team or individual responsible
- `environment`: one of development, staging, production

## Company Relationship Standard
The relationship standard requires:
- `dataClassification`: public, internal, confidential, or restricted
- `encrypted`: boolean indicating encryption in transit

## Why This Matters
Standards provide consistent governance across all architectures while keeping CALM flexible and extensible.
