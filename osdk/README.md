<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-drone — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-drone-v1`
- **Display Name**: Autonomous Drone Operation Platform
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `droneOperationsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `droneOperationsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DroneAirframe` (PK: `entityId`) — A registered physical drone unit in the fleet, tracked from registration through maintenance cycles to decommission.
- `FlightMission` (PK: `entityId`) — A planned autonomous flight mission with waypoints, payload specifications, and execution mode governance.
- `FlightSession` (PK: `entityId`) — An active or completed flight session linking a mission to a specific airframe, capturing real-time operational state.
- `GeofenceZone` (PK: `entityId`) — A defined geographic boundary that restricts or permits drone flight operations within a specified airspace volume.
- `OperatorStation` (PK: `entityId`) — A certified ground control station from which drone operations are monitored and commanded.
- `TelemetryFrame` (PK: `entityId`) — A single ingested telemetry data frame from a drone airframe, containing sensor readings and flight state snapshots.
