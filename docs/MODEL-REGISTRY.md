# Model universe / cycle03
Five category entries (not every production BMW): M4 Competition, i4, X5, 330i and M440i. Each has own session configuration, paint options, camera frame schema, specifications and provenance fields. Only M4 has a verified licensed downloadable GLB. Others explicitly show editorial fallback; no unlicensed/substitute cars. Quantitative specs withheld when unverified.

Registry scales by adding data; current generic Scene supports M4 only. Per-model GLB URL and camera-frame consumption must be added for future licensed models, not silently assumed.

Supabase BMW CAR BASE project is COMING_UP after restore. No schema/migration/anonymous-auth persistence has run. UI explicitly labels session-only saving. Secure migration and cloud client prepared locally but not deployed. A session UUID alone is not an RLS security boundary; use real anonymous auth.uid ownership.

Research: https://www.awwwards.com/sites/smart-3d-car-configurator and https://www.awwwards.com/sites/classics-garage informed category exploration and product-centred interaction. Cycle03 still needs camera choreography, actual gallery thumbnails and demand rendering validation.
