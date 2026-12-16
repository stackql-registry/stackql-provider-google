--- 
title: data_stores
hide_title: false
hide_table_of_contents: false
keywords:
  - data_stores
  - discoveryengine
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the data_stores resource in the google discoveryengine service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>data_stores</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="data_stores" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.discoveryengine.data_stores" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="projects_locations_collections_data_stores_get"
    values={[
        { label: 'projects_locations_collections_data_stores_get', value: 'projects_locations_collections_data_stores_get' },
        { label: 'projects_locations_collections_data_stores_list', value: 'projects_locations_collections_data_stores_list' },
        { label: 'projects_locations_data_stores_get', value: 'projects_locations_data_stores_get' },
        { label: 'projects_locations_data_stores_list', value: 'projects_locations_data_stores_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The full resource name of the data store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection_id&#125;/dataStores/&#123;data_store_id&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="aclEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether data in the DataStore has ACL information. If set to `true`, the source data must have ACL. ACL will be ingested when data is ingested by DocumentService.ImportDocuments methods. When ACL is enabled for the DataStore, Document can't be accessed by calling DocumentService.GetDocument or DocumentService.ListDocuments. Currently ACL is only supported in `GENERIC` industry vertical with non-`PUBLIC_WEBSITE` content config.</td>
</tr>
<tr>
    <td><CopyableCode code="advancedSiteSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for advanced site search. (id: GoogleCloudDiscoveryengineV1AdvancedSiteSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="billingEstimation" /></td>
    <td><code>object</code></td>
    <td>Output only. Data size estimation for billing. (id: GoogleCloudDiscoveryengineV1DataStoreBillingEstimation)</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the DataStore. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproach" /></td>
    <td><code>string</code></td>
    <td>Optional. Configuration for configurable billing approach. See (CONFIGURABLE_BILLING_APPROACH_UNSPECIFIED, CONFIGURABLE_SUBSCRIPTION_INDEXING_CORE, CONFIGURABLE_CONSUMPTION_EMBEDDING)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproachUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when configurable_billing_approach was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="contentConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The content config of the data store. If this field is unset, the server behavior defaults to ContentConfig.NO_CONTENT. (CONTENT_CONFIG_UNSPECIFIED, NO_CONTENT, CONTENT_REQUIRED, PUBLIC_WEBSITE, GOOGLE_WORKSPACE)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp the DataStore was created at.</td>
</tr>
<tr>
    <td><CopyableCode code="dataProtectionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the data protection policy for the data store. (id: GoogleCloudDiscoveryengineV1DataProtectionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSchemaId" /></td>
    <td><code>string</code></td>
    <td>Output only. The id of the default Schema associated to this data store.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The data store display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="documentProcessingConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for Document understanding and enrichment. (id: GoogleCloudDiscoveryengineV1DocumentProcessingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="federatedSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If set, this DataStore is a federated search DataStore. (id: GoogleCloudDiscoveryengineV1DataStoreFederatedSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="healthcareFhirConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for `HEALTHCARE_FHIR` vertical. (id: GoogleCloudDiscoveryengineV1HealthcareFhirConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="identityMappingStore" /></td>
    <td><code>string</code></td>
    <td>Immutable. The fully qualified resource name of the associated IdentityMappingStore. This field can only be set for acl_enabled DataStores with `THIRD_PARTY` or `GSUITE` IdP. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="industryVertical" /></td>
    <td><code>string</code></td>
    <td>Immutable. The industry vertical that the data store registers. (INDUSTRY_VERTICAL_UNSPECIFIED, GENERIC, MEDIA, HEALTHCARE_FHIR)</td>
</tr>
<tr>
    <td><CopyableCode code="isInfobotFaqDataStore" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set, this DataStore is an Infobot FAQ DataStore.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this DataStore at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the DataStore will be protected by the KMS key, as indicated in the cmek_config field.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageQueryUnderstandingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Natural Language Query Understanding. (id: GoogleCloudDiscoveryengineV1NaturalLanguageQueryUnderstandingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="servingConfigDataStore" /></td>
    <td><code>object</code></td>
    <td>Optional. Stores serving config at DataStore level. (id: GoogleCloudDiscoveryengineV1DataStoreServingConfigDataStore)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>The solutions that the data store enrolls. Available solutions for each industry_vertical: * `MEDIA`: `SOLUTION_TYPE_RECOMMENDATION` and `SOLUTION_TYPE_SEARCH`. * `SITE_SEARCH`: `SOLUTION_TYPE_SEARCH` is automatically enrolled. Other solutions cannot be enrolled.</td>
</tr>
<tr>
    <td><CopyableCode code="startingSchema" /></td>
    <td><code>object</code></td>
    <td>The start schema to use for this DataStore when provisioning it. If unset, a default vertical specialized schema will be used. This field is only used by CreateDataStore API, and will be ignored if used in other APIs. This field will be omitted from all API responses including CreateDataStore API. To retrieve a schema of a DataStore, use SchemaService.GetSchema API instead. The provided schema will be validated against certain rules on schema. Learn more from [this doc](https://cloud.google.com/generative-ai-app-builder/docs/provide-schema). (id: GoogleCloudDiscoveryengineV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="workspaceConfig" /></td>
    <td><code>object</code></td>
    <td>Config to store data store type configuration for workspace data. This must be set when DataStore.content_config is set as DataStore.ContentConfig.GOOGLE_WORKSPACE. (id: GoogleCloudDiscoveryengineV1WorkspaceConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_collections_data_stores_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The full resource name of the data store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection_id&#125;/dataStores/&#123;data_store_id&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="aclEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether data in the DataStore has ACL information. If set to `true`, the source data must have ACL. ACL will be ingested when data is ingested by DocumentService.ImportDocuments methods. When ACL is enabled for the DataStore, Document can't be accessed by calling DocumentService.GetDocument or DocumentService.ListDocuments. Currently ACL is only supported in `GENERIC` industry vertical with non-`PUBLIC_WEBSITE` content config.</td>
</tr>
<tr>
    <td><CopyableCode code="advancedSiteSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for advanced site search. (id: GoogleCloudDiscoveryengineV1AdvancedSiteSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="billingEstimation" /></td>
    <td><code>object</code></td>
    <td>Output only. Data size estimation for billing. (id: GoogleCloudDiscoveryengineV1DataStoreBillingEstimation)</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the DataStore. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproach" /></td>
    <td><code>string</code></td>
    <td>Optional. Configuration for configurable billing approach. See (CONFIGURABLE_BILLING_APPROACH_UNSPECIFIED, CONFIGURABLE_SUBSCRIPTION_INDEXING_CORE, CONFIGURABLE_CONSUMPTION_EMBEDDING)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproachUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when configurable_billing_approach was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="contentConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The content config of the data store. If this field is unset, the server behavior defaults to ContentConfig.NO_CONTENT. (CONTENT_CONFIG_UNSPECIFIED, NO_CONTENT, CONTENT_REQUIRED, PUBLIC_WEBSITE, GOOGLE_WORKSPACE)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp the DataStore was created at.</td>
</tr>
<tr>
    <td><CopyableCode code="dataProtectionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the data protection policy for the data store. (id: GoogleCloudDiscoveryengineV1DataProtectionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSchemaId" /></td>
    <td><code>string</code></td>
    <td>Output only. The id of the default Schema associated to this data store.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The data store display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="documentProcessingConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for Document understanding and enrichment. (id: GoogleCloudDiscoveryengineV1DocumentProcessingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="federatedSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If set, this DataStore is a federated search DataStore. (id: GoogleCloudDiscoveryengineV1DataStoreFederatedSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="healthcareFhirConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for `HEALTHCARE_FHIR` vertical. (id: GoogleCloudDiscoveryengineV1HealthcareFhirConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="identityMappingStore" /></td>
    <td><code>string</code></td>
    <td>Immutable. The fully qualified resource name of the associated IdentityMappingStore. This field can only be set for acl_enabled DataStores with `THIRD_PARTY` or `GSUITE` IdP. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="industryVertical" /></td>
    <td><code>string</code></td>
    <td>Immutable. The industry vertical that the data store registers. (INDUSTRY_VERTICAL_UNSPECIFIED, GENERIC, MEDIA, HEALTHCARE_FHIR)</td>
</tr>
<tr>
    <td><CopyableCode code="isInfobotFaqDataStore" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set, this DataStore is an Infobot FAQ DataStore.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this DataStore at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the DataStore will be protected by the KMS key, as indicated in the cmek_config field.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageQueryUnderstandingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Natural Language Query Understanding. (id: GoogleCloudDiscoveryengineV1NaturalLanguageQueryUnderstandingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="servingConfigDataStore" /></td>
    <td><code>object</code></td>
    <td>Optional. Stores serving config at DataStore level. (id: GoogleCloudDiscoveryengineV1DataStoreServingConfigDataStore)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>The solutions that the data store enrolls. Available solutions for each industry_vertical: * `MEDIA`: `SOLUTION_TYPE_RECOMMENDATION` and `SOLUTION_TYPE_SEARCH`. * `SITE_SEARCH`: `SOLUTION_TYPE_SEARCH` is automatically enrolled. Other solutions cannot be enrolled.</td>
</tr>
<tr>
    <td><CopyableCode code="startingSchema" /></td>
    <td><code>object</code></td>
    <td>The start schema to use for this DataStore when provisioning it. If unset, a default vertical specialized schema will be used. This field is only used by CreateDataStore API, and will be ignored if used in other APIs. This field will be omitted from all API responses including CreateDataStore API. To retrieve a schema of a DataStore, use SchemaService.GetSchema API instead. The provided schema will be validated against certain rules on schema. Learn more from [this doc](https://cloud.google.com/generative-ai-app-builder/docs/provide-schema). (id: GoogleCloudDiscoveryengineV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="workspaceConfig" /></td>
    <td><code>object</code></td>
    <td>Config to store data store type configuration for workspace data. This must be set when DataStore.content_config is set as DataStore.ContentConfig.GOOGLE_WORKSPACE. (id: GoogleCloudDiscoveryengineV1WorkspaceConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The full resource name of the data store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection_id&#125;/dataStores/&#123;data_store_id&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="aclEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether data in the DataStore has ACL information. If set to `true`, the source data must have ACL. ACL will be ingested when data is ingested by DocumentService.ImportDocuments methods. When ACL is enabled for the DataStore, Document can't be accessed by calling DocumentService.GetDocument or DocumentService.ListDocuments. Currently ACL is only supported in `GENERIC` industry vertical with non-`PUBLIC_WEBSITE` content config.</td>
</tr>
<tr>
    <td><CopyableCode code="advancedSiteSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for advanced site search. (id: GoogleCloudDiscoveryengineV1AdvancedSiteSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="billingEstimation" /></td>
    <td><code>object</code></td>
    <td>Output only. Data size estimation for billing. (id: GoogleCloudDiscoveryengineV1DataStoreBillingEstimation)</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the DataStore. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproach" /></td>
    <td><code>string</code></td>
    <td>Optional. Configuration for configurable billing approach. See (CONFIGURABLE_BILLING_APPROACH_UNSPECIFIED, CONFIGURABLE_SUBSCRIPTION_INDEXING_CORE, CONFIGURABLE_CONSUMPTION_EMBEDDING)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproachUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when configurable_billing_approach was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="contentConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The content config of the data store. If this field is unset, the server behavior defaults to ContentConfig.NO_CONTENT. (CONTENT_CONFIG_UNSPECIFIED, NO_CONTENT, CONTENT_REQUIRED, PUBLIC_WEBSITE, GOOGLE_WORKSPACE)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp the DataStore was created at.</td>
</tr>
<tr>
    <td><CopyableCode code="dataProtectionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the data protection policy for the data store. (id: GoogleCloudDiscoveryengineV1DataProtectionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSchemaId" /></td>
    <td><code>string</code></td>
    <td>Output only. The id of the default Schema associated to this data store.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The data store display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="documentProcessingConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for Document understanding and enrichment. (id: GoogleCloudDiscoveryengineV1DocumentProcessingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="federatedSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If set, this DataStore is a federated search DataStore. (id: GoogleCloudDiscoveryengineV1DataStoreFederatedSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="healthcareFhirConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for `HEALTHCARE_FHIR` vertical. (id: GoogleCloudDiscoveryengineV1HealthcareFhirConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="identityMappingStore" /></td>
    <td><code>string</code></td>
    <td>Immutable. The fully qualified resource name of the associated IdentityMappingStore. This field can only be set for acl_enabled DataStores with `THIRD_PARTY` or `GSUITE` IdP. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="industryVertical" /></td>
    <td><code>string</code></td>
    <td>Immutable. The industry vertical that the data store registers. (INDUSTRY_VERTICAL_UNSPECIFIED, GENERIC, MEDIA, HEALTHCARE_FHIR)</td>
</tr>
<tr>
    <td><CopyableCode code="isInfobotFaqDataStore" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set, this DataStore is an Infobot FAQ DataStore.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this DataStore at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the DataStore will be protected by the KMS key, as indicated in the cmek_config field.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageQueryUnderstandingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Natural Language Query Understanding. (id: GoogleCloudDiscoveryengineV1NaturalLanguageQueryUnderstandingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="servingConfigDataStore" /></td>
    <td><code>object</code></td>
    <td>Optional. Stores serving config at DataStore level. (id: GoogleCloudDiscoveryengineV1DataStoreServingConfigDataStore)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>The solutions that the data store enrolls. Available solutions for each industry_vertical: * `MEDIA`: `SOLUTION_TYPE_RECOMMENDATION` and `SOLUTION_TYPE_SEARCH`. * `SITE_SEARCH`: `SOLUTION_TYPE_SEARCH` is automatically enrolled. Other solutions cannot be enrolled.</td>
</tr>
<tr>
    <td><CopyableCode code="startingSchema" /></td>
    <td><code>object</code></td>
    <td>The start schema to use for this DataStore when provisioning it. If unset, a default vertical specialized schema will be used. This field is only used by CreateDataStore API, and will be ignored if used in other APIs. This field will be omitted from all API responses including CreateDataStore API. To retrieve a schema of a DataStore, use SchemaService.GetSchema API instead. The provided schema will be validated against certain rules on schema. Learn more from [this doc](https://cloud.google.com/generative-ai-app-builder/docs/provide-schema). (id: GoogleCloudDiscoveryengineV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="workspaceConfig" /></td>
    <td><code>object</code></td>
    <td>Config to store data store type configuration for workspace data. This must be set when DataStore.content_config is set as DataStore.ContentConfig.GOOGLE_WORKSPACE. (id: GoogleCloudDiscoveryengineV1WorkspaceConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="projects_locations_data_stores_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Immutable. Identifier. The full resource name of the data store. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/collections/&#123;collection_id&#125;/dataStores/&#123;data_store_id&#125;`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="aclEnabled" /></td>
    <td><code>boolean</code></td>
    <td>Immutable. Whether data in the DataStore has ACL information. If set to `true`, the source data must have ACL. ACL will be ingested when data is ingested by DocumentService.ImportDocuments methods. When ACL is enabled for the DataStore, Document can't be accessed by calling DocumentService.GetDocument or DocumentService.ListDocuments. Currently ACL is only supported in `GENERIC` industry vertical with non-`PUBLIC_WEBSITE` content config.</td>
</tr>
<tr>
    <td><CopyableCode code="advancedSiteSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for advanced site search. (id: GoogleCloudDiscoveryengineV1AdvancedSiteSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="billingEstimation" /></td>
    <td><code>object</code></td>
    <td>Output only. Data size estimation for billing. (id: GoogleCloudDiscoveryengineV1DataStoreBillingEstimation)</td>
</tr>
<tr>
    <td><CopyableCode code="cmekConfig" /></td>
    <td><code>object</code></td>
    <td>Output only. CMEK-related information for the DataStore. (id: GoogleCloudDiscoveryengineV1CmekConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproach" /></td>
    <td><code>string</code></td>
    <td>Optional. Configuration for configurable billing approach. See (CONFIGURABLE_BILLING_APPROACH_UNSPECIFIED, CONFIGURABLE_SUBSCRIPTION_INDEXING_CORE, CONFIGURABLE_CONSUMPTION_EMBEDDING)</td>
</tr>
<tr>
    <td><CopyableCode code="configurableBillingApproachUpdateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The timestamp when configurable_billing_approach was last updated.</td>
</tr>
<tr>
    <td><CopyableCode code="contentConfig" /></td>
    <td><code>string</code></td>
    <td>Immutable. The content config of the data store. If this field is unset, the server behavior defaults to ContentConfig.NO_CONTENT. (CONTENT_CONFIG_UNSPECIFIED, NO_CONTENT, CONTENT_REQUIRED, PUBLIC_WEBSITE, GOOGLE_WORKSPACE)</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp the DataStore was created at.</td>
</tr>
<tr>
    <td><CopyableCode code="dataProtectionPolicy" /></td>
    <td><code>object</code></td>
    <td>Optional. Specifies the data protection policy for the data store. (id: GoogleCloudDiscoveryengineV1DataProtectionPolicy)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultSchemaId" /></td>
    <td><code>string</code></td>
    <td>Output only. The id of the default Schema associated to this data store.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The data store display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.</td>
</tr>
<tr>
    <td><CopyableCode code="documentProcessingConfig" /></td>
    <td><code>object</code></td>
    <td>Configuration for Document understanding and enrichment. (id: GoogleCloudDiscoveryengineV1DocumentProcessingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="federatedSearchConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. If set, this DataStore is a federated search DataStore. (id: GoogleCloudDiscoveryengineV1DataStoreFederatedSearchConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="healthcareFhirConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for `HEALTHCARE_FHIR` vertical. (id: GoogleCloudDiscoveryengineV1HealthcareFhirConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="identityMappingStore" /></td>
    <td><code>string</code></td>
    <td>Immutable. The fully qualified resource name of the associated IdentityMappingStore. This field can only be set for acl_enabled DataStores with `THIRD_PARTY` or `GSUITE` IdP. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/identityMappingStores/&#123;identity_mapping_store&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="industryVertical" /></td>
    <td><code>string</code></td>
    <td>Immutable. The industry vertical that the data store registers. (INDUSTRY_VERTICAL_UNSPECIFIED, GENERIC, MEDIA, HEALTHCARE_FHIR)</td>
</tr>
<tr>
    <td><CopyableCode code="isInfobotFaqDataStore" /></td>
    <td><code>boolean</code></td>
    <td>Optional. If set, this DataStore is an Infobot FAQ DataStore.</td>
</tr>
<tr>
    <td><CopyableCode code="kmsKeyName" /></td>
    <td><code>string</code></td>
    <td>Input only. The KMS key to be used to protect this DataStore at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the DataStore will be protected by the KMS key, as indicated in the cmek_config field.</td>
</tr>
<tr>
    <td><CopyableCode code="naturalLanguageQueryUnderstandingConfig" /></td>
    <td><code>object</code></td>
    <td>Optional. Configuration for Natural Language Query Understanding. (id: GoogleCloudDiscoveryengineV1NaturalLanguageQueryUnderstandingConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="servingConfigDataStore" /></td>
    <td><code>object</code></td>
    <td>Optional. Stores serving config at DataStore level. (id: GoogleCloudDiscoveryengineV1DataStoreServingConfigDataStore)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionTypes" /></td>
    <td><code>array</code></td>
    <td>The solutions that the data store enrolls. Available solutions for each industry_vertical: * `MEDIA`: `SOLUTION_TYPE_RECOMMENDATION` and `SOLUTION_TYPE_SEARCH`. * `SITE_SEARCH`: `SOLUTION_TYPE_SEARCH` is automatically enrolled. Other solutions cannot be enrolled.</td>
</tr>
<tr>
    <td><CopyableCode code="startingSchema" /></td>
    <td><code>object</code></td>
    <td>The start schema to use for this DataStore when provisioning it. If unset, a default vertical specialized schema will be used. This field is only used by CreateDataStore API, and will be ignored if used in other APIs. This field will be omitted from all API responses including CreateDataStore API. To retrieve a schema of a DataStore, use SchemaService.GetSchema API instead. The provided schema will be validated against certain rules on schema. Learn more from [this doc](https://cloud.google.com/generative-ai-app-builder/docs/provide-schema). (id: GoogleCloudDiscoveryengineV1Schema)</td>
</tr>
<tr>
    <td><CopyableCode code="workspaceConfig" /></td>
    <td><code>object</code></td>
    <td>Config to store data store type configuration for workspace data. This must be set when DataStore.content_config is set as DataStore.ContentConfig.GOOGLE_WORKSPACE. (id: GoogleCloudDiscoveryengineV1WorkspaceConfig)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#projects_locations_collections_data_stores_get"><CopyableCode code="projects_locations_collections_data_stores_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_list"><CopyableCode code="projects_locations_collections_data_stores_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the DataStores associated with the project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_get"><CopyableCode code="projects_locations_data_stores_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Gets a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_list"><CopyableCode code="projects_locations_data_stores_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all the DataStores associated with the project.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_create"><CopyableCode code="projects_locations_collections_data_stores_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cmek_config_name"><code>cmek_config_name</code></a>, <a href="#parameter-create_advanced_site_search"><code>create_advanced_site_search</code></a>, <a href="#parameter-data_store_id"><code>data_store_id</code></a>, <a href="#parameter-disable_cmek"><code>disable_cmek</code></a>, <a href="#parameter-skip_default_schema_creation"><code>skip_default_schema_creation</code></a></td>
    <td>Creates a DataStore. DataStore is for storing Documents. To serve these documents for Search, or Recommendation use case, an Engine needs to be created separately.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_create"><CopyableCode code="projects_locations_data_stores_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-cmek_config_name"><code>cmek_config_name</code></a>, <a href="#parameter-create_advanced_site_search"><code>create_advanced_site_search</code></a>, <a href="#parameter-data_store_id"><code>data_store_id</code></a>, <a href="#parameter-disable_cmek"><code>disable_cmek</code></a>, <a href="#parameter-skip_default_schema_creation"><code>skip_default_schema_creation</code></a></td>
    <td>Creates a DataStore. DataStore is for storing Documents. To serve these documents for Search, or Recommendation use case, an Engine needs to be created separately.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_patch"><CopyableCode code="projects_locations_collections_data_stores_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a DataStore</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_patch"><CopyableCode code="projects_locations_data_stores_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a DataStore</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_delete"><CopyableCode code="projects_locations_collections_data_stores_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-collections_id"><code>collections_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_delete"><CopyableCode code="projects_locations_data_stores_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-data_stores_id"><code>data_stores_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a DataStore.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_complete_query"><CopyableCode code="projects_locations_collections_data_stores_complete_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-includeTailSuggestions"><code>includeTailSuggestions</code></a>, <a href="#parameter-query"><code>query</code></a>, <a href="#parameter-queryModel"><code>queryModel</code></a>, <a href="#parameter-userPseudoId"><code>userPseudoId</code></a></td>
    <td>Completes the specified user input with keyword suggestions.</td>
</tr>
<tr>
    <td><a href="#projects_locations_collections_data_stores_train_custom_model"><CopyableCode code="projects_locations_collections_data_stores_train_custom_model" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-collectionsId"><code>collectionsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Trains a custom model.</td>
</tr>
<tr>
    <td><a href="#projects_locations_data_stores_complete_query"><CopyableCode code="projects_locations_data_stores_complete_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-dataStoresId"><code>dataStoresId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-includeTailSuggestions"><code>includeTailSuggestions</code></a>, <a href="#parameter-query"><code>query</code></a>, <a href="#parameter-queryModel"><code>queryModel</code></a>, <a href="#parameter-userPseudoId"><code>userPseudoId</code></a></td>
    <td>Completes the specified user input with keyword suggestions.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-collectionsId">
    <td><CopyableCode code="collectionsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-collections_id">
    <td><CopyableCode code="collections_id" /></td>
    <td><code>string</code></td>
    <td> (wire: collectionsId)</td>
</tr>
<tr id="parameter-dataStoresId">
    <td><CopyableCode code="dataStoresId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-data_stores_id">
    <td><CopyableCode code="data_stores_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoresId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-cmek_config_name">
    <td><CopyableCode code="cmek_config_name" /></td>
    <td><code>string</code></td>
    <td> (wire: cmekConfigName)</td>
</tr>
<tr id="parameter-create_advanced_site_search">
    <td><CopyableCode code="create_advanced_site_search" /></td>
    <td><code>boolean</code></td>
    <td> (wire: createAdvancedSiteSearch)</td>
</tr>
<tr id="parameter-data_store_id">
    <td><CopyableCode code="data_store_id" /></td>
    <td><code>string</code></td>
    <td> (wire: dataStoreId)</td>
</tr>
<tr id="parameter-disable_cmek">
    <td><CopyableCode code="disable_cmek" /></td>
    <td><code>boolean</code></td>
    <td> (wire: disableCmek)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-includeTailSuggestions">
    <td><CopyableCode code="includeTailSuggestions" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-query">
    <td><CopyableCode code="query" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-queryModel">
    <td><CopyableCode code="queryModel" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-skip_default_schema_creation">
    <td><CopyableCode code="skip_default_schema_creation" /></td>
    <td><code>boolean</code></td>
    <td> (wire: skipDefaultSchemaCreation)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
<tr id="parameter-userPseudoId">
    <td><CopyableCode code="userPseudoId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_get"
    values={[
        { label: 'projects_locations_collections_data_stores_get', value: 'projects_locations_collections_data_stores_get' },
        { label: 'projects_locations_collections_data_stores_list', value: 'projects_locations_collections_data_stores_list' },
        { label: 'projects_locations_data_stores_get', value: 'projects_locations_data_stores_get' },
        { label: 'projects_locations_data_stores_list', value: 'projects_locations_data_stores_list' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_get">

Gets a DataStore.

```sql
SELECT
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig
FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_list">

Lists all the DataStores associated with the project.

```sql
SELECT
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig
FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND collections_id = '{{ collections_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_get">

Gets a DataStore.

```sql
SELECT
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig
FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND data_stores_id = '{{ data_stores_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_list">

Lists all the DataStores associated with the project.

```sql
SELECT
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig
FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_create"
    values={[
        { label: 'projects_locations_collections_data_stores_create', value: 'projects_locations_collections_data_stores_create' },
        { label: 'projects_locations_data_stores_create', value: 'projects_locations_data_stores_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_create">

Creates a DataStore. DataStore is for storing Documents. To serve these documents for Search, or Recommendation use case, an Engine needs to be created separately.

```sql
INSERT INTO google.discoveryengine.data_stores (
data__aclEnabled,
data__advancedSiteSearchConfig,
data__configurableBillingApproach,
data__contentConfig,
data__dataProtectionPolicy,
data__displayName,
data__documentProcessingConfig,
data__federatedSearchConfig,
data__healthcareFhirConfig,
data__identityMappingStore,
data__industryVertical,
data__isInfobotFaqDataStore,
data__kmsKeyName,
data__name,
data__naturalLanguageQueryUnderstandingConfig,
data__servingConfigDataStore,
data__solutionTypes,
data__startingSchema,
data__workspaceConfig,
locations_id,
collections_id,
projectsId,
cmek_config_name,
create_advanced_site_search,
data_store_id,
disable_cmek,
skip_default_schema_creation
)
SELECT 
{{ aclEnabled }},
'{{ advancedSiteSearchConfig }}',
'{{ configurableBillingApproach }}',
'{{ contentConfig }}',
'{{ dataProtectionPolicy }}',
'{{ displayName }}',
'{{ documentProcessingConfig }}',
'{{ federatedSearchConfig }}',
'{{ healthcareFhirConfig }}',
'{{ identityMappingStore }}',
'{{ industryVertical }}',
{{ isInfobotFaqDataStore }},
'{{ kmsKeyName }}',
'{{ name }}',
'{{ naturalLanguageQueryUnderstandingConfig }}',
'{{ servingConfigDataStore }}',
'{{ solutionTypes }}',
'{{ startingSchema }}',
'{{ workspaceConfig }}',
'{{ locations_id }}',
'{{ collections_id }}',
'{{ projectsId }}',
'{{ cmek_config_name }}',
'{{ create_advanced_site_search }}',
'{{ data_store_id }}',
'{{ disable_cmek }}',
'{{ skip_default_schema_creation }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_create">

Creates a DataStore. DataStore is for storing Documents. To serve these documents for Search, or Recommendation use case, an Engine needs to be created separately.

```sql
INSERT INTO google.discoveryengine.data_stores (
data__aclEnabled,
data__advancedSiteSearchConfig,
data__configurableBillingApproach,
data__contentConfig,
data__dataProtectionPolicy,
data__displayName,
data__documentProcessingConfig,
data__federatedSearchConfig,
data__healthcareFhirConfig,
data__identityMappingStore,
data__industryVertical,
data__isInfobotFaqDataStore,
data__kmsKeyName,
data__name,
data__naturalLanguageQueryUnderstandingConfig,
data__servingConfigDataStore,
data__solutionTypes,
data__startingSchema,
data__workspaceConfig,
locations_id,
projectsId,
cmek_config_name,
create_advanced_site_search,
data_store_id,
disable_cmek,
skip_default_schema_creation
)
SELECT 
{{ aclEnabled }},
'{{ advancedSiteSearchConfig }}',
'{{ configurableBillingApproach }}',
'{{ contentConfig }}',
'{{ dataProtectionPolicy }}',
'{{ displayName }}',
'{{ documentProcessingConfig }}',
'{{ federatedSearchConfig }}',
'{{ healthcareFhirConfig }}',
'{{ identityMappingStore }}',
'{{ industryVertical }}',
{{ isInfobotFaqDataStore }},
'{{ kmsKeyName }}',
'{{ name }}',
'{{ naturalLanguageQueryUnderstandingConfig }}',
'{{ servingConfigDataStore }}',
'{{ solutionTypes }}',
'{{ startingSchema }}',
'{{ workspaceConfig }}',
'{{ locations_id }}',
'{{ projectsId }}',
'{{ cmek_config_name }}',
'{{ create_advanced_site_search }}',
'{{ data_store_id }}',
'{{ disable_cmek }}',
'{{ skip_default_schema_creation }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: data_stores
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the data_stores resource.
    - name: collections_id
      value: "{{ collections_id }}"
      description: Required parameter for the data_stores resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the data_stores resource.
    - name: aclEnabled
      value: {{ aclEnabled }}
      description: |
        Immutable. Whether data in the DataStore has ACL information. If set to \`true\`, the source data must have ACL. ACL will be ingested when data is ingested by DocumentService.ImportDocuments methods. When ACL is enabled for the DataStore, Document can't be accessed by calling DocumentService.GetDocument or DocumentService.ListDocuments. Currently ACL is only supported in \`GENERIC\` industry vertical with non-\`PUBLIC_WEBSITE\` content config.
    - name: advancedSiteSearchConfig
      description: |
        Optional. Configuration for advanced site search.
      value:
        disableAutomaticRefresh: {{ disableAutomaticRefresh }}
        disableInitialIndex: {{ disableInitialIndex }}
    - name: configurableBillingApproach
      value: "{{ configurableBillingApproach }}"
      description: |
        Optional. Configuration for configurable billing approach. See
      valid_values: ['CONFIGURABLE_BILLING_APPROACH_UNSPECIFIED', 'CONFIGURABLE_SUBSCRIPTION_INDEXING_CORE', 'CONFIGURABLE_CONSUMPTION_EMBEDDING']
    - name: contentConfig
      value: "{{ contentConfig }}"
      description: |
        Immutable. The content config of the data store. If this field is unset, the server behavior defaults to ContentConfig.NO_CONTENT.
      valid_values: ['CONTENT_CONFIG_UNSPECIFIED', 'NO_CONTENT', 'CONTENT_REQUIRED', 'PUBLIC_WEBSITE', 'GOOGLE_WORKSPACE']
    - name: dataProtectionPolicy
      description: |
        Optional. Specifies the data protection policy for the data store.
      value:
        sensitiveDataProtectionPolicy:
          policy: "{{ policy }}"
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The data store display name. This field must be a UTF-8 encoded string with a length limit of 128 characters. Otherwise, an INVALID_ARGUMENT error is returned.
    - name: documentProcessingConfig
      description: |
        Configuration for Document understanding and enrichment.
      value:
        chunkingConfig:
          layoutBasedChunkingConfig:
            chunkSize: {{ chunkSize }}
            includeAncestorHeadings: {{ includeAncestorHeadings }}
        defaultParsingConfig:
          digitalParsingConfig: "{{ digitalParsingConfig }}"
          layoutParsingConfig:
            enableGetProcessedDocument: {{ enableGetProcessedDocument }}
            enableImageAnnotation: {{ enableImageAnnotation }}
            enableLlmLayoutParsing: {{ enableLlmLayoutParsing }}
            enableTableAnnotation: {{ enableTableAnnotation }}
            excludeHtmlClasses:
              - "{{ excludeHtmlClasses }}"
            excludeHtmlElements:
              - "{{ excludeHtmlElements }}"
            excludeHtmlIds:
              - "{{ excludeHtmlIds }}"
            structuredContentTypes:
              - "{{ structuredContentTypes }}"
          ocrParsingConfig:
            enhancedDocumentElements:
              - "{{ enhancedDocumentElements }}"
            useNativeText: {{ useNativeText }}
        name: "{{ name }}"
        parsingConfigOverrides: "{{ parsingConfigOverrides }}"
    - name: federatedSearchConfig
      description: |
        Optional. If set, this DataStore is a federated search DataStore.
      value:
        alloyDbConfig:
          alloydbAiNlConfig:
            nlConfigId: "{{ nlConfigId }}"
          alloydbConnectionConfig:
            authMode: "{{ authMode }}"
            database: "{{ database }}"
            enablePsvs: {{ enablePsvs }}
            instance: "{{ instance }}"
            password: "{{ password }}"
            user: "{{ user }}"
          returnedFields:
            - "{{ returnedFields }}"
        notebooklmConfig:
          notebooks:
            - "{{ notebooks }}"
          searchConfig: "{{ searchConfig }}"
        thirdPartyOauthConfig:
          appName: "{{ appName }}"
          instanceName: "{{ instanceName }}"
    - name: healthcareFhirConfig
      description: |
        Optional. Configuration for \`HEALTHCARE_FHIR\` vertical.
      value:
        enableConfigurableSchema: {{ enableConfigurableSchema }}
        enableStaticIndexingForBatchIngestion: {{ enableStaticIndexingForBatchIngestion }}
        initialFilterGroups:
          - "{{ initialFilterGroups }}"
    - name: identityMappingStore
      value: "{{ identityMappingStore }}"
      description: |
        Immutable. The fully qualified resource name of the associated IdentityMappingStore. This field can only be set for acl_enabled DataStores with \`THIRD_PARTY\` or \`GSUITE\` IdP. Format: \`projects/{project}/locations/{location}/identityMappingStores/{identity_mapping_store}\`.
    - name: industryVertical
      value: "{{ industryVertical }}"
      description: |
        Immutable. The industry vertical that the data store registers.
      valid_values: ['INDUSTRY_VERTICAL_UNSPECIFIED', 'GENERIC', 'MEDIA', 'HEALTHCARE_FHIR']
    - name: isInfobotFaqDataStore
      value: {{ isInfobotFaqDataStore }}
      description: |
        Optional. If set, this DataStore is an Infobot FAQ DataStore.
    - name: kmsKeyName
      value: "{{ kmsKeyName }}"
      description: |
        Input only. The KMS key to be used to protect this DataStore at creation time. Must be set for requests that need to comply with CMEK Org Policy protections. If this field is set and processed successfully, the DataStore will be protected by the KMS key, as indicated in the cmek_config field.
    - name: name
      value: "{{ name }}"
      description: |
        Immutable. Identifier. The full resource name of the data store. Format: \`projects/{project}/locations/{location}/collections/{collection_id}/dataStores/{data_store_id}\`. This field must be a UTF-8 encoded string with a length limit of 1024 characters.
    - name: naturalLanguageQueryUnderstandingConfig
      description: |
        Optional. Configuration for Natural Language Query Understanding.
      value:
        mode: "{{ mode }}"
    - name: servingConfigDataStore
      description: |
        Optional. Stores serving config at DataStore level.
      value:
        disabledForServing: {{ disabledForServing }}
    - name: solutionTypes
      value:
        - "{{ solutionTypes }}"
      description: |
        The solutions that the data store enrolls. Available solutions for each industry_vertical: * \`MEDIA\`: \`SOLUTION_TYPE_RECOMMENDATION\` and \`SOLUTION_TYPE_SEARCH\`. * \`SITE_SEARCH\`: \`SOLUTION_TYPE_SEARCH\` is automatically enrolled. Other solutions cannot be enrolled.
    - name: startingSchema
      description: |
        The start schema to use for this DataStore when provisioning it. If unset, a default vertical specialized schema will be used. This field is only used by CreateDataStore API, and will be ignored if used in other APIs. This field will be omitted from all API responses including CreateDataStore API. To retrieve a schema of a DataStore, use SchemaService.GetSchema API instead. The provided schema will be validated against certain rules on schema. Learn more from [this doc](https://cloud.google.com/generative-ai-app-builder/docs/provide-schema).
      value:
        jsonSchema: "{{ jsonSchema }}"
        name: "{{ name }}"
        structSchema: "{{ structSchema }}"
    - name: workspaceConfig
      description: |
        Config to store data store type configuration for workspace data. This must be set when DataStore.content_config is set as DataStore.ContentConfig.GOOGLE_WORKSPACE.
      value:
        dasherCustomerId: "{{ dasherCustomerId }}"
        superAdminEmailAddress: "{{ superAdminEmailAddress }}"
        superAdminServiceAccount: "{{ superAdminServiceAccount }}"
        type: "{{ type }}"
    - name: cmek_config_name
      value: "{{ cmek_config_name }}"
    - name: create_advanced_site_search
      value: {{ create_advanced_site_search }}
    - name: data_store_id
      value: "{{ data_store_id }}"
    - name: disable_cmek
      value: {{ disable_cmek }}
    - name: skip_default_schema_creation
      value: {{ skip_default_schema_creation }}
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_patch"
    values={[
        { label: 'projects_locations_collections_data_stores_patch', value: 'projects_locations_collections_data_stores_patch' },
        { label: 'projects_locations_data_stores_patch', value: 'projects_locations_data_stores_patch' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_patch">

Updates a DataStore

```sql
UPDATE google.discoveryengine.data_stores
SET 
data__aclEnabled = {{ aclEnabled }},
data__advancedSiteSearchConfig = '{{ advancedSiteSearchConfig }}',
data__configurableBillingApproach = '{{ configurableBillingApproach }}',
data__contentConfig = '{{ contentConfig }}',
data__dataProtectionPolicy = '{{ dataProtectionPolicy }}',
data__displayName = '{{ displayName }}',
data__documentProcessingConfig = '{{ documentProcessingConfig }}',
data__federatedSearchConfig = '{{ federatedSearchConfig }}',
data__healthcareFhirConfig = '{{ healthcareFhirConfig }}',
data__identityMappingStore = '{{ identityMappingStore }}',
data__industryVertical = '{{ industryVertical }}',
data__isInfobotFaqDataStore = {{ isInfobotFaqDataStore }},
data__kmsKeyName = '{{ kmsKeyName }}',
data__name = '{{ name }}',
data__naturalLanguageQueryUnderstandingConfig = '{{ naturalLanguageQueryUnderstandingConfig }}',
data__servingConfigDataStore = '{{ servingConfigDataStore }}',
data__solutionTypes = '{{ solutionTypes }}',
data__startingSchema = '{{ startingSchema }}',
data__workspaceConfig = '{{ workspaceConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig;
```
</TabItem>
<TabItem value="projects_locations_data_stores_patch">

Updates a DataStore

```sql
UPDATE google.discoveryengine.data_stores
SET 
data__aclEnabled = {{ aclEnabled }},
data__advancedSiteSearchConfig = '{{ advancedSiteSearchConfig }}',
data__configurableBillingApproach = '{{ configurableBillingApproach }}',
data__contentConfig = '{{ contentConfig }}',
data__dataProtectionPolicy = '{{ dataProtectionPolicy }}',
data__displayName = '{{ displayName }}',
data__documentProcessingConfig = '{{ documentProcessingConfig }}',
data__federatedSearchConfig = '{{ federatedSearchConfig }}',
data__healthcareFhirConfig = '{{ healthcareFhirConfig }}',
data__identityMappingStore = '{{ identityMappingStore }}',
data__industryVertical = '{{ industryVertical }}',
data__isInfobotFaqDataStore = {{ isInfobotFaqDataStore }},
data__kmsKeyName = '{{ kmsKeyName }}',
data__name = '{{ name }}',
data__naturalLanguageQueryUnderstandingConfig = '{{ naturalLanguageQueryUnderstandingConfig }}',
data__servingConfigDataStore = '{{ servingConfigDataStore }}',
data__solutionTypes = '{{ solutionTypes }}',
data__startingSchema = '{{ startingSchema }}',
data__workspaceConfig = '{{ workspaceConfig }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
aclEnabled,
advancedSiteSearchConfig,
billingEstimation,
cmekConfig,
configurableBillingApproach,
configurableBillingApproachUpdateTime,
contentConfig,
createTime,
dataProtectionPolicy,
defaultSchemaId,
displayName,
documentProcessingConfig,
federatedSearchConfig,
healthcareFhirConfig,
identityMappingStore,
industryVertical,
isInfobotFaqDataStore,
kmsKeyName,
naturalLanguageQueryUnderstandingConfig,
servingConfigDataStore,
solutionTypes,
startingSchema,
workspaceConfig;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="projects_locations_collections_data_stores_delete"
    values={[
        { label: 'projects_locations_collections_data_stores_delete', value: 'projects_locations_collections_data_stores_delete' },
        { label: 'projects_locations_data_stores_delete', value: 'projects_locations_data_stores_delete' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_delete">

Deletes a DataStore.

```sql
DELETE FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' --required
AND collections_id = '{{ collections_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_delete">

Deletes a DataStore.

```sql
DELETE FROM google.discoveryengine.data_stores
WHERE locations_id = '{{ locations_id }}' --required
AND data_stores_id = '{{ data_stores_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="projects_locations_collections_data_stores_complete_query"
    values={[
        { label: 'projects_locations_collections_data_stores_complete_query', value: 'projects_locations_collections_data_stores_complete_query' },
        { label: 'projects_locations_collections_data_stores_train_custom_model', value: 'projects_locations_collections_data_stores_train_custom_model' },
        { label: 'projects_locations_data_stores_complete_query', value: 'projects_locations_data_stores_complete_query' }
    ]}
>
<TabItem value="projects_locations_collections_data_stores_complete_query">

Completes the specified user input with keyword suggestions.

```sql
EXEC google.discoveryengine.data_stores.projects_locations_collections_data_stores_complete_query 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@includeTailSuggestions={{ includeTailSuggestions }}, 
@query='{{ query }}', 
@queryModel='{{ queryModel }}', 
@userPseudoId='{{ userPseudoId }}'
;
```
</TabItem>
<TabItem value="projects_locations_collections_data_stores_train_custom_model">

Trains a custom model.

```sql
EXEC google.discoveryengine.data_stores.projects_locations_collections_data_stores_train_custom_model 
@locationsId='{{ locationsId }}' --required, 
@collectionsId='{{ collectionsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"errorConfig": "{{ errorConfig }}", 
"gcsTrainingInput": "{{ gcsTrainingInput }}", 
"modelId": "{{ modelId }}", 
"modelType": "{{ modelType }}"
}'
;
```
</TabItem>
<TabItem value="projects_locations_data_stores_complete_query">

Completes the specified user input with keyword suggestions.

```sql
EXEC google.discoveryengine.data_stores.projects_locations_data_stores_complete_query 
@locationsId='{{ locationsId }}' --required, 
@dataStoresId='{{ dataStoresId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@includeTailSuggestions={{ includeTailSuggestions }}, 
@query='{{ query }}', 
@queryModel='{{ queryModel }}', 
@userPseudoId='{{ userPseudoId }}'
;
```
</TabItem>
</Tabs>
