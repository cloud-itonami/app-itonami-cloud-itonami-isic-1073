import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace AdvisorRecommendation {
  export type PropertyKeys =
    | 'adopted'
    | 'confidenceLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'recommendationCategory'
    | 'recommendationId'
    | 'recommendationTimestamp'
    | 'targetPhase'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorDecisions: GovernorDecision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Adopted'
     */
    readonly adopted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceLevel'
     */
    readonly confidenceLevel: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'RecommendationCategory'
     */
    readonly recommendationCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecommendationId'
     */
    readonly recommendationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecommendationTimestamp'
     */
    readonly recommendationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetPhase'
     */
    readonly targetPhase: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AdvisorRecommendation, AdvisorRecommendation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorRecommendation.Props = keyof AdvisorRecommendation.Props,
  > = $Osdk.Instance<AdvisorRecommendation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AdvisorRecommendation.Props = keyof AdvisorRecommendation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AdvisorRecommendation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AdvisorRecommendation';
  primaryKeyApiName: 'recommendationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AdvisorRecommendation.ObjectSet;
    props: AdvisorRecommendation.Props;
    linksType: AdvisorRecommendation.Links;
    strictProps: AdvisorRecommendation.StrictProps;
    requiredProps: 'recommendationId';
    apiName: 'AdvisorRecommendation';
    description: 'A sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance within the confectionery manufacturing pipeline.';
    displayName: 'Advisor Recommendation';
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
      governorDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recommendationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Adopted'
       */
      adopted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceLevel'
       */
      confidenceLevel: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RecommendationCategory'
       */
      recommendationCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationId'
       */
      recommendationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecommendationTimestamp'
       */
      recommendationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetPhase'
       */
      targetPhase: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.AdvisorRecommendation';
    status: 'ACTIVE';
    titleProperty: 'recommendationId';
    type: 'object';
    visibility: undefined;
  };
}

export const AdvisorRecommendation = {
  type: 'object',
  apiName: 'AdvisorRecommendation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recommendationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AdvisorRecommendation',
  },
} satisfies AdvisorRecommendation & { internalDoNotUseMetadata: { rid: string } } as AdvisorRecommendation;
