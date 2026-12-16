export const REPO_FULL_NAME = "cloud-itonami/app-itonami-drone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-drone-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.droneoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDrone" as const;
export const ONTOLOGY_DISPLAY_NAME = "Autonomous Drone Operation Platform" as const;
export const ONTOLOGY_SUMMARY = "Ontology for fleet registry, mission planning, telemetry ingestion, geofencing, and operator certification across the drone.etzhayyim.com autonomous flight platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "droneOperationsToRepositoryAnchor",
    "fromObject": "DroneAirframe",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "droneOperationsToCanonicalParent",
    "fromObject": "DroneAirframe",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/drone-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DroneAirframe": "entityId",
  "FlightMission": "entityId",
  "FlightSession": "entityId",
  "GeofenceZone": "entityId",
  "OperatorStation": "entityId",
  "TelemetryFrame": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-airframe": {
    "objectType": "DroneAirframe",
    "primaryKey": "entityId"
  },
  "launch-flight-mission": {
    "objectType": "FlightMission",
    "primaryKey": "entityId"
  },
  "ingest-telemetry-frame": {
    "objectType": "TelemetryFrame",
    "primaryKey": "entityId"
  },
  "activate-geofence-zone": {
    "objectType": "GeofenceZone",
    "primaryKey": "entityId"
  },
  "certify-operator-station": {
    "objectType": "OperatorStation",
    "primaryKey": "entityId"
  },
  "close-flight-session": {
    "objectType": "FlightSession",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
