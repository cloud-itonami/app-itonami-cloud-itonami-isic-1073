import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeFinishedProductBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allergenLabel: {
      displayName: 'AllergenLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productionDate: {
      displayName: 'ProductionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    productType: {
      displayName: 'ProductType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shelfLifeDays: {
      displayName: 'ShelfLifeDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalWeightKg: {
      displayName: 'TotalWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Mark a finished product batch as compliance-verified and logistics-ready with full allergen labeling.
   */
  export interface Params {
    readonly allergenLabel: ActionParam.PrimitiveType<'string'>;

    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly complianceStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly productionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly productType: ActionParam.PrimitiveType<'string'>;

    readonly shelfLifeDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a finished product batch as compliance-verified and logistics-ready with full allergen labeling.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeFinishedProductBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeFinishedProductBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a finished product batch as compliance-verified and logistics-ready with full allergen labeling.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allergenLabel
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"string">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [productionDate]
 * @param {ActionParam.PrimitiveType<"string">} productType
 * @param {ActionParam.PrimitiveType<"integer">} [shelfLifeDays]
 * @param {ActionParam.PrimitiveType<"double">} totalWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeFinishedProductBatch extends ActionDefinition<finalizeFinishedProductBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeFinishedProductBatch';
    description: 'Mark a finished product batch as compliance-verified and logistics-ready with full allergen labeling.';
    displayName: 'Finalize Finished Product Batch';
    modifiedEntities: {
      FinishedProductBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeFinishedProductBatch.ParamsDefinition;
    rid: 'ri.action.finalize-finished-product-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-finished-product-batch';

    signatures: finalizeFinishedProductBatch.Signatures;
  };
  apiName: 'finalizeFinishedProductBatch';
  type: 'action';
  unsanitizedApiName: 'finalize-finished-product-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeFinishedProductBatch: finalizeFinishedProductBatch = {
  apiName: 'finalizeFinishedProductBatch',
  type: 'action',
  unsanitizedApiName: 'finalize-finished-product-batch',
  osdkMetadata: $osdkMetadata,
};
