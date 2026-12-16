<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hakken-runtime — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hakken-runtime-v1`
- **Display Name**: Hakken OEM Sales-Phase Decision Runtime
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hakkenOemSalesPhaseToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hakkenOemSalesPhaseToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BrandProduct` (PK: `entityId`) — A branded product line item that serves as the reference entity for OEM candidate matching.
- `OemCandidate` (PK: `entityId`) — An original-equipment-manufacturer candidate sourced for potential brand-product substitution.
- `SalesPhase` (PK: `entityId`) — A defined sales phase through which promoted OEM candidates are routed.
- `PromotionRecord` (PK: `entityId`) — A record linking an OEM candidate to a sales phase after successful promotion evaluation.
- `PipelineRun` (PK: `entityId`) — A single execution of the hakken decision pipeline across its eight stages.
- `OperatorNotification` (PK: `entityId`) — An alert or advisory message emitted to the human operator during pipeline execution.
