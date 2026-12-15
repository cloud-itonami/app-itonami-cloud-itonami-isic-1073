import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRawMaterialIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cadmiumPpm: {
      displayName: 'CadmiumPpm';
      multiplicity: false;
      nullable: true;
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
    gradeClassification: {
      displayName: 'GradeClassification';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moisturePercent: {
      displayName: 'MoisturePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    originRegion: {
      displayName: 'OriginRegion';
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
    weightKg: {
      displayName: 'WeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Register a new raw material delivery (cocoa-bean, sugar, or other) with inspection results and quality grading.
   */
  export interface Params {
    readonly cadmiumPpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gradeClassification: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly moisturePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly originRegion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new raw material delivery (cocoa-bean, sugar, or other) with inspection results and quality grading.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRawMaterialIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRawMaterialIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new raw material delivery (cocoa-bean, sugar, or other) with inspection results and quality grading.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [cadmiumPpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} gradeClassification
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"double">} [moisturePercent]
 * @param {ActionParam.PrimitiveType<"string">} originRegion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightKg]
 */
export interface registerRawMaterialIntake extends ActionDefinition<registerRawMaterialIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRawMaterialIntake';
    description: 'Register a new raw material delivery (cocoa-bean, sugar, or other) with inspection results and quality grading.';
    displayName: 'Register Raw Material Intake';
    modifiedEntities: {
      RawMaterialIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRawMaterialIntake.ParamsDefinition;
    rid: 'ri.action.register-raw-material-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-raw-material-intake';

    signatures: registerRawMaterialIntake.Signatures;
  };
  apiName: 'registerRawMaterialIntake';
  type: 'action';
  unsanitizedApiName: 'register-raw-material-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRawMaterialIntake: registerRawMaterialIntake = {
  apiName: 'registerRawMaterialIntake',
  type: 'action',
  unsanitizedApiName: 'register-raw-material-intake',
  osdkMetadata: $osdkMetadata,
};
