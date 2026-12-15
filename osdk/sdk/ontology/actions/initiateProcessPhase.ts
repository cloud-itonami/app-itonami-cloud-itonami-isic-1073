import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProcessPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cocoaContentPercent: {
      displayName: 'CocoaContentPercent';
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
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    particleSizeMicron: {
      displayName: 'ParticleSizeMicron';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    processTemperatureC: {
      displayName: 'ProcessTemperatureC';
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
    viscosityPaS: {
      displayName: 'ViscosityPaS';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Start a manufacturing phase (roasting, winnowing, conching, tempering, or molding) with specified process parameters.
   */
  export interface Params {
    readonly cocoaContentPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly particleSizeMicron?: ActionParam.PrimitiveType<'double'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly processTemperatureC: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viscosityPaS?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a manufacturing phase (roasting, winnowing, conching, tempering, or molding) with specified process parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProcessPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProcessPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a manufacturing phase (roasting, winnowing, conching, tempering, or molding) with specified process parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [cocoaContentPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"double">} [particleSizeMicron]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"double">} processTemperatureC
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [viscosityPaS]
 */
export interface initiateProcessPhase extends ActionDefinition<initiateProcessPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProcessPhase';
    description: 'Start a manufacturing phase (roasting, winnowing, conching, tempering, or molding) with specified process parameters.';
    displayName: 'Initiate Process Phase';
    modifiedEntities: {
      ProcessPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProcessPhase.ParamsDefinition;
    rid: 'ri.action.initiate-process-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-process-phase';

    signatures: initiateProcessPhase.Signatures;
  };
  apiName: 'initiateProcessPhase';
  type: 'action';
  unsanitizedApiName: 'initiate-process-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProcessPhase: initiateProcessPhase = {
  apiName: 'initiateProcessPhase',
  type: 'action',
  unsanitizedApiName: 'initiate-process-phase',
  osdkMetadata: $osdkMetadata,
};
