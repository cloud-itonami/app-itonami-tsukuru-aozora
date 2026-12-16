<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-tsukuru-aozora — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-tsukuru-aozora-v1`
- **Display Name**: Tsukuru Manufacturing Orchestration
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `tsukuruManufacturingOrchestrationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `tsukuruManufacturingOrchestrationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Manufacturer` (PK: `entityId`) — A registered manufacturing entity in the Tsukuru marketplace, identified by a DID and capable of fulfilling production orders.
- `ProductionOrder` (PK: `entityId`) — A factory-direct order placed through the Tsukuru actor, tracking lifecycle from creation through fulfillment.
- `QualityInspection` (PK: `entityId`) — A quality inspection record submitted against a production order, capturing pass/fail results and defect details.
- `Factory` (PK: `entityId`) — A physical manufacturing facility registered in the factory registry, associated with one or more manufacturers.
- `ExportControlScreening` (PK: `entityId`) — An export control screening record that determines whether a production order or manufacturer is permitted for international trade.
- `ProductionProgress` (PK: `entityId`) — A milestone or progress report recorded against a production order, tracking manufacturing execution.
