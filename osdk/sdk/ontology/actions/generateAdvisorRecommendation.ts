import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateAdvisorRecommendation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adopted: {
      displayName: 'Adopted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    confidenceLevel: {
      displayName: 'ConfidenceLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationCategory: {
      displayName: 'RecommendationCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationId: {
      displayName: 'RecommendationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recommendationTimestamp: {
      displayName: 'RecommendationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetPhase: {
      displayName: 'TargetPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Produce a sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance.
   */
  export interface Params {
    readonly adopted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly confidenceLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly recommendationCategory: ActionParam.PrimitiveType<'string'>;

    readonly recommendationId: ActionParam.PrimitiveType<'string'>;

    readonly recommendationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetPhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produce a sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateAdvisorRecommendation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateAdvisorRecommendation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produce a sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [adopted]
 * @param {ActionParam.PrimitiveType<"double">} confidenceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} recommendationCategory
 * @param {ActionParam.PrimitiveType<"string">} recommendationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [recommendationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} targetPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateAdvisorRecommendation extends ActionDefinition<generateAdvisorRecommendation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateAdvisorRecommendation';
    description: 'Produce a sealed LLM advisor recommendation for process optimization, quality improvement, or compliance guidance.';
    displayName: 'Generate Advisor Recommendation';
    modifiedEntities: {
      AdvisorRecommendation: {
        created: true;
        modified: false;
      };
    };
    parameters: generateAdvisorRecommendation.ParamsDefinition;
    rid: 'ri.action.generate-advisor-recommendation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-advisor-recommendation';

    signatures: generateAdvisorRecommendation.Signatures;
  };
  apiName: 'generateAdvisorRecommendation';
  type: 'action';
  unsanitizedApiName: 'generate-advisor-recommendation';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateAdvisorRecommendation: generateAdvisorRecommendation = {
  apiName: 'generateAdvisorRecommendation',
  type: 'action',
  unsanitizedApiName: 'generate-advisor-recommendation',
  osdkMetadata: $osdkMetadata,
};
