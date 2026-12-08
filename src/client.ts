import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AcceptCertificateTransfer } from "./resources/accept-certificate-transfer.js";
import { ActiveViolations } from "./resources/active-violations.js";
import { AttachedPolicies } from "./resources/attached-policies.js";
import { Audit } from "./resources/audit.js";
import { Authorizer } from "./resources/authorizer.js";
import { Authorizers } from "./resources/authorizers.js";
import { BehaviorModelTraining } from "./resources/behavior-model-training.js";
import { BillingGroups } from "./resources/billing-groups.js";
import { CacertificateApi } from "./resources/cacertificate-api.js";
import { Cacertificates } from "./resources/cacertificates.js";
import { CancelCertificateTransfer } from "./resources/cancel-certificate-transfer.js";
import { CertificateApi } from "./resources/certificate-api.js";
import { CertificateProviders } from "./resources/certificate-providers.js";
import { CertificatesByCa } from "./resources/certificates-by-ca.js";
import { CertificatesOutGoing } from "./resources/certificates-out-going.js";
import { Certificates } from "./resources/certificates.js";
import { CommandExecutions } from "./resources/command-executions.js";
import { Commands } from "./resources/commands.js";
import { Confirmdestination } from "./resources/confirmdestination.js";
import { CustomMetric } from "./resources/custom-metric.js";
import { CustomMetrics } from "./resources/custom-metrics.js";
import { Data } from "./resources/data.js";
import { DefaultAuthorizer } from "./resources/default-authorizer.js";
import { Destinations } from "./resources/destinations.js";
import { Detect } from "./resources/detect.js";
import { DeviceProfiles } from "./resources/device-profiles.js";
import { Dimensions } from "./resources/dimensions.js";
import { DomainConfigurations } from "./resources/domain-configurations.js";
import { DynamicThingGroups } from "./resources/dynamic-thing-groups.js";
import { EffectivePolicies } from "./resources/effective-policies.js";
import { Endpoint } from "./resources/endpoint.js";
import { EventConfigurations } from "./resources/event-configurations.js";
import { FleetMetric } from "./resources/fleet-metric.js";
import { FleetMetrics } from "./resources/fleet-metrics.js";
import { FuotaTasks } from "./resources/fuota-tasks.js";
import { Indexing } from "./resources/indexing.js";
import { Indices } from "./resources/indices.js";
import { JobTemplates } from "./resources/job-templates.js";
import { Jobs } from "./resources/jobs.js";
import { KeysAndCertificate } from "./resources/keys-and-certificate.js";
import { LogLevels } from "./resources/log-levels.js";
import { LoggingOptionsApi } from "./resources/logging-options-api.js";
import { ManagedJobTemplates } from "./resources/managed-job-templates.js";
import { MetricValues } from "./resources/metric-values.js";
import { Mitigationactions } from "./resources/mitigationactions.js";
import { MulticastGroups } from "./resources/multicast-groups.js";
import { NetworkAnalyzerConfigurationsApi } from "./resources/network-analyzer-configurations-api.js";
import { Operations } from "./resources/operations.js";
import { OtaUpdates } from "./resources/ota-updates.js";
import { Packages } from "./resources/packages.js";
import { PartnerAccounts } from "./resources/partner-accounts.js";
import { Policies } from "./resources/policies.js";
import { PolicyPrincipals } from "./resources/policy-principals.js";
import { PolicyTargets } from "./resources/policy-targets.js";
import { PositionConfigurations } from "./resources/position-configurations.js";
import { PrincipalPolicies } from "./resources/principal-policies.js";
import { Principals } from "./resources/principals.js";
import { ProvisioningTemplates } from "./resources/provisioning-templates.js";
import { Registrationcode } from "./resources/registrationcode.js";
import { RejectCertificateTransfer } from "./resources/reject-certificate-transfer.js";
import { RoleAliases } from "./resources/role-aliases.js";
import { Rules } from "./resources/rules.js";
import { SecurityProfileBehaviors } from "./resources/security-profile-behaviors.js";
import { SecurityProfilesForTarget } from "./resources/security-profiles-for-target.js";
import { SecurityProfiles } from "./resources/security-profiles.js";
import { ServiceProfiles } from "./resources/service-profiles.js";
import { Session } from "./resources/session.js";
import { Shadows } from "./resources/shadows.js";
import { Streams } from "./resources/streams.js";
import { Suitedefinitions } from "./resources/suitedefinitions.js";
import { Suiteruns } from "./resources/suiteruns.js";
import { Tags } from "./resources/tags.js";
import { TargetPolicies } from "./resources/target-policies.js";
import { Tasks } from "./resources/tasks.js";
import { TestAuthorization } from "./resources/test-authorization.js";
import { ThingGroups } from "./resources/thing-groups.js";
import { ThingRegistrationTasks } from "./resources/thing-registration-tasks.js";
import { ThingTypes } from "./resources/thing-types.js";
import { Things } from "./resources/things.js";
import { TransferCertificate } from "./resources/transfer-certificate.js";
import { Untag } from "./resources/untag.js";
import { V2LoggingLevel } from "./resources/v2-logging-level.js";
import { V2LoggingOptions } from "./resources/v2-logging-options.js";
import { Versions } from "./resources/versions.js";
import { ViolationEvents } from "./resources/violation-events.js";
import { Violations } from "./resources/violations.js";
import { WirelessDeviceImportTaskApi } from "./resources/wireless-device-import-task-api.js";
import { WirelessDevices } from "./resources/wireless-devices.js";
import { WirelessGatewayTaskDefinitions } from "./resources/wireless-gateway-task-definitions.js";
import { WirelessGateways } from "./resources/wireless-gateways.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS IoT. 1 operation(s).
 */
export class AmazonIotCoreClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #acceptCertificateTransfer?: AcceptCertificateTransfer;
  #activeViolations?: ActiveViolations;
  #attachedPolicies?: AttachedPolicies;
  #audit?: Audit;
  #authorizer?: Authorizer;
  #authorizers?: Authorizers;
  #behaviorModelTraining?: BehaviorModelTraining;
  #billingGroups?: BillingGroups;
  #cacertificateApi?: CacertificateApi;
  #cacertificates?: Cacertificates;
  #cancelCertificateTransfer?: CancelCertificateTransfer;
  #certificateApi?: CertificateApi;
  #certificateProviders?: CertificateProviders;
  #certificates?: Certificates;
  #certificatesByCa?: CertificatesByCa;
  #certificatesOutGoing?: CertificatesOutGoing;
  #commandExecutions?: CommandExecutions;
  #commands?: Commands;
  #confirmdestination?: Confirmdestination;
  #customMetric?: CustomMetric;
  #customMetrics?: CustomMetrics;
  #data?: Data;
  #defaultAuthorizer?: DefaultAuthorizer;
  #destinations?: Destinations;
  #detect?: Detect;
  #deviceProfiles?: DeviceProfiles;
  #dimensions?: Dimensions;
  #domainConfigurations?: DomainConfigurations;
  #dynamicThingGroups?: DynamicThingGroups;
  #effectivePolicies?: EffectivePolicies;
  #endpoint?: Endpoint;
  #eventConfigurations?: EventConfigurations;
  #fleetMetric?: FleetMetric;
  #fleetMetrics?: FleetMetrics;
  #fuotaTasks?: FuotaTasks;
  #indexing?: Indexing;
  #indices?: Indices;
  #jobTemplates?: JobTemplates;
  #jobs?: Jobs;
  #keysAndCertificate?: KeysAndCertificate;
  #logLevels?: LogLevels;
  #loggingOptionsApi?: LoggingOptionsApi;
  #managedJobTemplates?: ManagedJobTemplates;
  #metricValues?: MetricValues;
  #mitigationactions?: Mitigationactions;
  #multicastGroups?: MulticastGroups;
  #networkAnalyzerConfigurationsApi?: NetworkAnalyzerConfigurationsApi;
  #operations?: Operations;
  #otaUpdates?: OtaUpdates;
  #packages?: Packages;
  #partnerAccounts?: PartnerAccounts;
  #policies?: Policies;
  #policyPrincipals?: PolicyPrincipals;
  #policyTargets?: PolicyTargets;
  #positionConfigurations?: PositionConfigurations;
  #principalPolicies?: PrincipalPolicies;
  #principals?: Principals;
  #provisioningTemplates?: ProvisioningTemplates;
  #registrationcode?: Registrationcode;
  #rejectCertificateTransfer?: RejectCertificateTransfer;
  #roleAliases?: RoleAliases;
  #rules?: Rules;
  #securityProfileBehaviors?: SecurityProfileBehaviors;
  #securityProfiles?: SecurityProfiles;
  #securityProfilesForTarget?: SecurityProfilesForTarget;
  #serviceProfiles?: ServiceProfiles;
  #session?: Session;
  #shadows?: Shadows;
  #streams?: Streams;
  #suitedefinitions?: Suitedefinitions;
  #suiteruns?: Suiteruns;
  #tags?: Tags;
  #targetPolicies?: TargetPolicies;
  #tasks?: Tasks;
  #testAuthorization?: TestAuthorization;
  #thingGroups?: ThingGroups;
  #thingRegistrationTasks?: ThingRegistrationTasks;
  #thingTypes?: ThingTypes;
  #things?: Things;
  #transferCertificate?: TransferCertificate;
  #untag?: Untag;
  #v2LoggingLevel?: V2LoggingLevel;
  #v2LoggingOptions?: V2LoggingOptions;
  #versions?: Versions;
  #violationEvents?: ViolationEvents;
  #violations?: Violations;
  #wirelessDeviceImportTaskApi?: WirelessDeviceImportTaskApi;
  #wirelessDevices?: WirelessDevices;
  #wirelessGatewayTaskDefinitions?: WirelessGatewayTaskDefinitions;
  #wirelessGateways?: WirelessGateways;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IOT_CORE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIotCoreClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get acceptCertificateTransfer(): AcceptCertificateTransfer {
    return (this.#acceptCertificateTransfer ??= new AcceptCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get activeViolations(): ActiveViolations {
    return (this.#activeViolations ??= new ActiveViolations(this.#rawClient, this.#servers, this.#auth));
  }

  get attachedPolicies(): AttachedPolicies {
    return (this.#attachedPolicies ??= new AttachedPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get audit(): Audit {
    return (this.#audit ??= new Audit(this.#rawClient, this.#servers, this.#auth));
  }

  get authorizer(): Authorizer {
    return (this.#authorizer ??= new Authorizer(this.#rawClient, this.#servers, this.#auth));
  }

  get authorizers(): Authorizers {
    return (this.#authorizers ??= new Authorizers(this.#rawClient, this.#servers, this.#auth));
  }

  get behaviorModelTraining(): BehaviorModelTraining {
    return (this.#behaviorModelTraining ??= new BehaviorModelTraining(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get billingGroups(): BillingGroups {
    return (this.#billingGroups ??= new BillingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get cacertificateApi(): CacertificateApi {
    return (this.#cacertificateApi ??= new CacertificateApi(this.#rawClient, this.#servers, this.#auth));
  }

  get cacertificates(): Cacertificates {
    return (this.#cacertificates ??= new Cacertificates(this.#rawClient, this.#servers, this.#auth));
  }

  get cancelCertificateTransfer(): CancelCertificateTransfer {
    return (this.#cancelCertificateTransfer ??= new CancelCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get certificateApi(): CertificateApi {
    return (this.#certificateApi ??= new CertificateApi(this.#rawClient, this.#servers, this.#auth));
  }

  get certificateProviders(): CertificateProviders {
    return (this.#certificateProviders ??= new CertificateProviders(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get certificates(): Certificates {
    return (this.#certificates ??= new Certificates(this.#rawClient, this.#servers, this.#auth));
  }

  get certificatesByCa(): CertificatesByCa {
    return (this.#certificatesByCa ??= new CertificatesByCa(this.#rawClient, this.#servers, this.#auth));
  }

  get certificatesOutGoing(): CertificatesOutGoing {
    return (this.#certificatesOutGoing ??= new CertificatesOutGoing(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get commandExecutions(): CommandExecutions {
    return (this.#commandExecutions ??= new CommandExecutions(this.#rawClient, this.#servers, this.#auth));
  }

  get commands(): Commands {
    return (this.#commands ??= new Commands(this.#rawClient, this.#servers, this.#auth));
  }

  get confirmdestination(): Confirmdestination {
    return (this.#confirmdestination ??= new Confirmdestination(this.#rawClient, this.#servers, this.#auth));
  }

  get customMetric(): CustomMetric {
    return (this.#customMetric ??= new CustomMetric(this.#rawClient, this.#servers, this.#auth));
  }

  get customMetrics(): CustomMetrics {
    return (this.#customMetrics ??= new CustomMetrics(this.#rawClient, this.#servers, this.#auth));
  }

  get data(): Data {
    return (this.#data ??= new Data(this.#rawClient, this.#servers, this.#auth));
  }

  get defaultAuthorizer(): DefaultAuthorizer {
    return (this.#defaultAuthorizer ??= new DefaultAuthorizer(this.#rawClient, this.#servers, this.#auth));
  }

  get destinations(): Destinations {
    return (this.#destinations ??= new Destinations(this.#rawClient, this.#servers, this.#auth));
  }

  get detect(): Detect {
    return (this.#detect ??= new Detect(this.#rawClient, this.#servers, this.#auth));
  }

  get deviceProfiles(): DeviceProfiles {
    return (this.#deviceProfiles ??= new DeviceProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get dimensions(): Dimensions {
    return (this.#dimensions ??= new Dimensions(this.#rawClient, this.#servers, this.#auth));
  }

  get domainConfigurations(): DomainConfigurations {
    return (this.#domainConfigurations ??= new DomainConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dynamicThingGroups(): DynamicThingGroups {
    return (this.#dynamicThingGroups ??= new DynamicThingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get effectivePolicies(): EffectivePolicies {
    return (this.#effectivePolicies ??= new EffectivePolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoint(): Endpoint {
    return (this.#endpoint ??= new Endpoint(this.#rawClient, this.#servers, this.#auth));
  }

  get eventConfigurations(): EventConfigurations {
    return (this.#eventConfigurations ??= new EventConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get fleetMetric(): FleetMetric {
    return (this.#fleetMetric ??= new FleetMetric(this.#rawClient, this.#servers, this.#auth));
  }

  get fleetMetrics(): FleetMetrics {
    return (this.#fleetMetrics ??= new FleetMetrics(this.#rawClient, this.#servers, this.#auth));
  }

  get fuotaTasks(): FuotaTasks {
    return (this.#fuotaTasks ??= new FuotaTasks(this.#rawClient, this.#servers, this.#auth));
  }

  get indexing(): Indexing {
    return (this.#indexing ??= new Indexing(this.#rawClient, this.#servers, this.#auth));
  }

  get indices(): Indices {
    return (this.#indices ??= new Indices(this.#rawClient, this.#servers, this.#auth));
  }

  get jobTemplates(): JobTemplates {
    return (this.#jobTemplates ??= new JobTemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get keysAndCertificate(): KeysAndCertificate {
    return (this.#keysAndCertificate ??= new KeysAndCertificate(this.#rawClient, this.#servers, this.#auth));
  }

  get logLevels(): LogLevels {
    return (this.#logLevels ??= new LogLevels(this.#rawClient, this.#servers, this.#auth));
  }

  get loggingOptionsApi(): LoggingOptionsApi {
    return (this.#loggingOptionsApi ??= new LoggingOptionsApi(this.#rawClient, this.#servers, this.#auth));
  }

  get managedJobTemplates(): ManagedJobTemplates {
    return (this.#managedJobTemplates ??= new ManagedJobTemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get metricValues(): MetricValues {
    return (this.#metricValues ??= new MetricValues(this.#rawClient, this.#servers, this.#auth));
  }

  get mitigationactions(): Mitigationactions {
    return (this.#mitigationactions ??= new Mitigationactions(this.#rawClient, this.#servers, this.#auth));
  }

  get multicastGroups(): MulticastGroups {
    return (this.#multicastGroups ??= new MulticastGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get networkAnalyzerConfigurationsApi(): NetworkAnalyzerConfigurationsApi {
    return (this.#networkAnalyzerConfigurationsApi ??= new NetworkAnalyzerConfigurationsApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get otaUpdates(): OtaUpdates {
    return (this.#otaUpdates ??= new OtaUpdates(this.#rawClient, this.#servers, this.#auth));
  }

  get packages(): Packages {
    return (this.#packages ??= new Packages(this.#rawClient, this.#servers, this.#auth));
  }

  get partnerAccounts(): PartnerAccounts {
    return (this.#partnerAccounts ??= new PartnerAccounts(this.#rawClient, this.#servers, this.#auth));
  }

  get policies(): Policies {
    return (this.#policies ??= new Policies(this.#rawClient, this.#servers, this.#auth));
  }

  get policyPrincipals(): PolicyPrincipals {
    return (this.#policyPrincipals ??= new PolicyPrincipals(this.#rawClient, this.#servers, this.#auth));
  }

  get policyTargets(): PolicyTargets {
    return (this.#policyTargets ??= new PolicyTargets(this.#rawClient, this.#servers, this.#auth));
  }

  get positionConfigurations(): PositionConfigurations {
    return (this.#positionConfigurations ??= new PositionConfigurations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get principalPolicies(): PrincipalPolicies {
    return (this.#principalPolicies ??= new PrincipalPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get principals(): Principals {
    return (this.#principals ??= new Principals(this.#rawClient, this.#servers, this.#auth));
  }

  get provisioningTemplates(): ProvisioningTemplates {
    return (this.#provisioningTemplates ??= new ProvisioningTemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get registrationcode(): Registrationcode {
    return (this.#registrationcode ??= new Registrationcode(this.#rawClient, this.#servers, this.#auth));
  }

  get rejectCertificateTransfer(): RejectCertificateTransfer {
    return (this.#rejectCertificateTransfer ??= new RejectCertificateTransfer(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get roleAliases(): RoleAliases {
    return (this.#roleAliases ??= new RoleAliases(this.#rawClient, this.#servers, this.#auth));
  }

  get rules(): Rules {
    return (this.#rules ??= new Rules(this.#rawClient, this.#servers, this.#auth));
  }

  get securityProfileBehaviors(): SecurityProfileBehaviors {
    return (this.#securityProfileBehaviors ??= new SecurityProfileBehaviors(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get securityProfiles(): SecurityProfiles {
    return (this.#securityProfiles ??= new SecurityProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get securityProfilesForTarget(): SecurityProfilesForTarget {
    return (this.#securityProfilesForTarget ??= new SecurityProfilesForTarget(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get serviceProfiles(): ServiceProfiles {
    return (this.#serviceProfiles ??= new ServiceProfiles(this.#rawClient, this.#servers, this.#auth));
  }

  get session(): Session {
    return (this.#session ??= new Session(this.#rawClient, this.#servers, this.#auth));
  }

  get shadows(): Shadows {
    return (this.#shadows ??= new Shadows(this.#rawClient, this.#servers, this.#auth));
  }

  get streams(): Streams {
    return (this.#streams ??= new Streams(this.#rawClient, this.#servers, this.#auth));
  }

  get suitedefinitions(): Suitedefinitions {
    return (this.#suitedefinitions ??= new Suitedefinitions(this.#rawClient, this.#servers, this.#auth));
  }

  get suiteruns(): Suiteruns {
    return (this.#suiteruns ??= new Suiteruns(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get targetPolicies(): TargetPolicies {
    return (this.#targetPolicies ??= new TargetPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }

  get testAuthorization(): TestAuthorization {
    return (this.#testAuthorization ??= new TestAuthorization(this.#rawClient, this.#servers, this.#auth));
  }

  get thingGroups(): ThingGroups {
    return (this.#thingGroups ??= new ThingGroups(this.#rawClient, this.#servers, this.#auth));
  }

  get thingRegistrationTasks(): ThingRegistrationTasks {
    return (this.#thingRegistrationTasks ??= new ThingRegistrationTasks(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get thingTypes(): ThingTypes {
    return (this.#thingTypes ??= new ThingTypes(this.#rawClient, this.#servers, this.#auth));
  }

  get things(): Things {
    return (this.#things ??= new Things(this.#rawClient, this.#servers, this.#auth));
  }

  get transferCertificate(): TransferCertificate {
    return (this.#transferCertificate ??= new TransferCertificate(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get untag(): Untag {
    return (this.#untag ??= new Untag(this.#rawClient, this.#servers, this.#auth));
  }

  get v2LoggingLevel(): V2LoggingLevel {
    return (this.#v2LoggingLevel ??= new V2LoggingLevel(this.#rawClient, this.#servers, this.#auth));
  }

  get v2LoggingOptions(): V2LoggingOptions {
    return (this.#v2LoggingOptions ??= new V2LoggingOptions(this.#rawClient, this.#servers, this.#auth));
  }

  get versions(): Versions {
    return (this.#versions ??= new Versions(this.#rawClient, this.#servers, this.#auth));
  }

  get violationEvents(): ViolationEvents {
    return (this.#violationEvents ??= new ViolationEvents(this.#rawClient, this.#servers, this.#auth));
  }

  get violations(): Violations {
    return (this.#violations ??= new Violations(this.#rawClient, this.#servers, this.#auth));
  }

  get wirelessDeviceImportTaskApi(): WirelessDeviceImportTaskApi {
    return (this.#wirelessDeviceImportTaskApi ??= new WirelessDeviceImportTaskApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get wirelessDevices(): WirelessDevices {
    return (this.#wirelessDevices ??= new WirelessDevices(this.#rawClient, this.#servers, this.#auth));
  }

  get wirelessGatewayTaskDefinitions(): WirelessGatewayTaskDefinitions {
    return (this.#wirelessGatewayTaskDefinitions ??= new WirelessGatewayTaskDefinitions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get wirelessGateways(): WirelessGateways {
    return (this.#wirelessGateways ??= new WirelessGateways(this.#rawClient, this.#servers, this.#auth));
  }
}
