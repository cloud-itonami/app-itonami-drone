export const REPO_FULL_NAME = "cloud-itonami/app-itonami-drone" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-drone-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dronefleetoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDrone" as const;
export const ONTOLOGY_DISPLAY_NAME = "Drone Fleet Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous drone fleet registry, mission planning, telemetry ingestion, geofencing, and operator dispatch across the drone.etzhayyim.com platform design." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/drone-fleet-operations-osdk/1" as const;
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
  "TelemetryFrame": "entityId",
  "GeofenceZone": "entityId",
  "OperatorStation": "entityId",
  "FlightSession": "entityId"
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
  "close-flight-session": {
    "objectType": "FlightSession",
    "primaryKey": "entityId"
  },
  "certify-operator-station": {
    "objectType": "OperatorStation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
