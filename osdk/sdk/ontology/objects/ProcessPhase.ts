import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RawMaterialIntake } from './RawMaterialIntake.js';
import type { FinishedProductBatch } from './FinishedProductBatch.js';
import type { GovernorDecision } from './GovernorDecision.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProcessPhase {
  export type PropertyKeys =
    | 'cocoaContentPercent'
    | 'createdAt'
    | 'decisionId'
    | 'durationMinutes'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'particleSizeMicron'
    | 'phaseId'
    | 'phaseName'
    | 'processTemperatureC'
    | 'updatedAt'
    | 'validationDigest'
    | 'viscosityPaS';

  export interface Links {
    readonly batches: FinishedProductBatch.ObjectSet;
    readonly governorDecisions: $SingleLinkAccessor<GovernorDecision>;
    readonly sourceIntakes: $SingleLinkAccessor<RawMaterialIntake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CocoaContentPercent'
     */
    readonly cocoaContentPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DurationMinutes'
     */
    readonly durationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParticleSizeMicron'
     */
    readonly particleSizeMicron: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PhaseName'
     */
    readonly phaseName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessTemperatureC'
     */
    readonly processTemperatureC: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ViscosityPaS'
     */
    readonly viscosityPaS: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProcessPhase, ProcessPhase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessPhase.Props = keyof ProcessPhase.Props,
  > = $Osdk.Instance<ProcessPhase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcessPhase.Props = keyof ProcessPhase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcessPhase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcessPhase';
  primaryKeyApiName: 'phaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcessPhase.ObjectSet;
    props: ProcessPhase.Props;
    linksType: ProcessPhase.Links;
    strictProps: ProcessPhase.StrictProps;
    requiredProps: 'phaseId';
    apiName: 'ProcessPhase';
    description: 'A discrete manufacturing phase (roasting, winnowing, conching, tempering, molding) with its parameters, duration, and completion status.';
    displayName: 'Process Phase';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      batches: $ObjectMetadata.Link<FinishedProductBatch, true>;
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, false>;
      sourceIntakes: $ObjectMetadata.Link<RawMaterialIntake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'phaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CocoaContentPercent'
       */
      cocoaContentPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DurationMinutes'
       */
      durationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticleSizeMicron'
       */
      particleSizeMicron: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseName'
       */
      phaseName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessTemperatureC'
       */
      processTemperatureC: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ViscosityPaS'
       */
      viscosityPaS: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.ProcessPhase';
    status: 'ACTIVE';
    titleProperty: 'phaseId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcessPhase = {
  type: 'object',
  apiName: 'ProcessPhase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'phaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcessPhase',
  },
} satisfies ProcessPhase & { internalDoNotUseMetadata: { rid: string } } as ProcessPhase;
