--- 
title: datasets
hide_title: false
hide_table_of_contents: false
keywords:
  - datasets
  - bigquery
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datasets resource in the google bigquery service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>datasets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="datasets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigquery.datasets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Output only. The fully-qualified unique name of the dataset in the format projectId:datasetId. The dataset name without the project name is given in the datasetId field. When creating a new dataset, leave this field blank, and instead specify the datasetId field.</td>
</tr>
<tr>
    <td><CopyableCode code="access" /></td>
    <td><code>array</code></td>
    <td>Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER; If you patch a dataset, then this field is overwritten by the patched dataset's access field. To add entities, you must supply the entire existing access array in addition to any new entities that you want to add.</td>
</tr>
<tr>
    <td><CopyableCode code="catalogSource" /></td>
    <td><code>string</code></td>
    <td>Output only. The origin of the dataset, one of: * (Unset) - Native BigQuery Dataset * BIGLAKE - Dataset is backed by a namespace stored natively in Biglake</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time when this dataset was created, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetReference" /></td>
    <td><code>object</code></td>
    <td>Required. A reference that identifies the dataset. (id: DatasetReference)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultCollation" /></td>
    <td><code>string</code></td>
    <td>Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultEncryptionConfiguration" /></td>
    <td><code>object</code></td>
    <td>The default encryption key for all tables in the dataset. After this property is set, the encryption key of all newly-created tables in the dataset is set to this value unless the table creation request or query explicitly overrides the key. (id: EncryptionConfiguration)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultPartitionExpirationMs" /></td>
    <td><code>string (int64)</code></td>
    <td>This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the `TimePartitioning.expirationMs` property on the new table. If you set `TimePartitioning.expirationMs` explicitly when creating a table, the `defaultPartitionExpirationMs` of the containing dataset is ignored. When creating a partitioned table, if `defaultPartitionExpirationMs` is set, the `defaultTableExpirationMs` value is ignored and the table will not be inherit a table expiration deadline.</td>
</tr>
<tr>
    <td><CopyableCode code="defaultRoundingMode" /></td>
    <td><code>string</code></td>
    <td>Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified. (ROUNDING_MODE_UNSPECIFIED, ROUND_HALF_AWAY_FROM_ZERO, ROUND_HALF_EVEN)</td>
</tr>
<tr>
    <td><CopyableCode code="defaultTableExpirationMs" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. A user-friendly description of the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A hash of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="externalCatalogDatasetOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options defining open source compatible datasets living in the BigQuery catalog. Contains metadata of open source database, schema or namespace represented by the current dataset. (id: ExternalCatalogDatasetOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="externalDatasetReference" /></td>
    <td><code>object</code></td>
    <td>Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL. (id: ExternalDatasetReference)</td>
</tr>
<tr>
    <td><CopyableCode code="failoverReservationId" /></td>
    <td><code>string</code></td>
    <td>Optional. The failover reservation associated with the dataset in the regionless format. Example: .. To learn about about failover reservations see: https://docs.cloud.google.com/bigquery/docs/managed-disaster-recovery#overview</td>
</tr>
<tr>
    <td><CopyableCode code="friendlyName" /></td>
    <td><code>string</code></td>
    <td>Optional. A descriptive name for the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="isCaseInsensitive" /></td>
    <td><code>boolean</code></td>
    <td>Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource type. (default: bigquery#dataset)</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See [Creating and Updating Dataset Labels](https://cloud.google.com/bigquery/docs/creating-managing-labels#creating_and_updating_dataset_labels) for more information.</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The date when this dataset was last modified, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="linkedDatasetMetadata" /></td>
    <td><code>object</code></td>
    <td>Output only. Metadata about the LinkedDataset. Filled out when the dataset type is LINKED. (id: LinkedDatasetMetadata)</td>
</tr>
<tr>
    <td><CopyableCode code="linkedDatasetSource" /></td>
    <td><code>object</code></td>
    <td>Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored. (id: LinkedDatasetSource)</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.</td>
</tr>
<tr>
    <td><CopyableCode code="maxTimeTravelHours" /></td>
    <td><code>string (int64)</code></td>
    <td>Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.</td>
</tr>
<tr>
    <td><CopyableCode code="replicas" /></td>
    <td><code>array</code></td>
    <td>Optional. The list of replicas in a cross region replicated or disaster recovery dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceTags" /></td>
    <td><code>object</code></td>
    <td>Optional. The [tags](https://cloud.google.com/bigquery/docs/tags) attached to this dataset. Tag keys are globally unique. Tag key is expected to be in the namespaced format, for example "123456789012/environment" where 123456789012 is the ID of the parent organization or project resource for this tag key. Tag value is expected to be the short name, for example "Production". See [Tag definitions](https://cloud.google.com/iam/docs/tags-access-control#definitions) for more details.</td>
</tr>
<tr>
    <td><CopyableCode code="restrictions" /></td>
    <td><code>object</code></td>
    <td>Optional. Output only. Restriction config for all tables and dataset. If set, restrict certain accesses on the dataset and all its tables based on the config. See [Data egress](https://cloud.google.com/bigquery/docs/analytics-hub-introduction#data_egress) for more details. (id: RestrictionConfig)</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="selfLink" /></td>
    <td><code>string</code></td>
    <td>Output only. A URL that can be used to access the resource again. You can use this URL in Get or Update requests to the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="storageBillingModel" /></td>
    <td><code>string</code></td>
    <td>Optional. Updates storage_billing_model for the dataset. (STORAGE_BILLING_MODEL_UNSPECIFIED, LOGICAL, PHYSICAL)</td>
</tr>
<tr>
    <td><CopyableCode code="tags" /></td>
    <td><code>array</code></td>
    <td>Output only. Tags for the dataset. To provide tags as inputs, use the `resourceTags` field.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. Same as `type` in `ListFormatDataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog, * BIGLAKE_ICEBERG - a Biglake dataset accessible through the Iceberg API, * BIGLAKE_HIVE - a Biglake dataset accessible through the Hive API.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>The fully-qualified, unique, opaque ID of the dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="catalogSource" /></td>
    <td><code>string</code></td>
    <td>Output only. The origin of the dataset, one of: * (Unset) - Native BigQuery Dataset. * BIGLAKE - Dataset is backed by a namespace stored natively in Biglake.</td>
</tr>
<tr>
    <td><CopyableCode code="datasetReference" /></td>
    <td><code>object</code></td>
    <td>The dataset reference. Use this property to access specific parts of the dataset's ID, such as project ID or dataset ID. (id: DatasetReference)</td>
</tr>
<tr>
    <td><CopyableCode code="externalDatasetReference" /></td>
    <td><code>object</code></td>
    <td>Output only. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL. (id: ExternalDatasetReference)</td>
</tr>
<tr>
    <td><CopyableCode code="friendlyName" /></td>
    <td><code>string</code></td>
    <td>An alternate name for the dataset. The friendly name is purely decorative in nature.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>The resource type. This property always returns the value "bigquery#dataset"</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels associated with this dataset. You can use these to organize and group your datasets.</td>
</tr>
<tr>
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>The geographic location where the dataset resides.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Output only. Same as `type` in `Dataset`. The type of the dataset, one of: * DEFAULT - only accessible by owner and authorized accounts, * PUBLIC - accessible by everyone, * LINKED - linked dataset, * EXTERNAL - dataset with definition in external metadata catalog, * BIGLAKE_ICEBERG - a Biglake dataset accessible through the Iceberg API, * BIGLAKE_HIVE - a Biglake dataset accessible through the Hive API.</td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-access_policy_version"><code>access_policy_version</code></a>, <a href="#parameter-dataset_view"><code>dataset_view</code></a></td>
    <td>Returns the dataset specified by datasetID. # IAM Permissions Requires the `bigquery.datasets.get` permission on the dataset.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-all"><code>all</code></a>, <a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists all datasets in the specified project to which the user has been granted the READER dataset role. # IAM Permissions Requires no specific IAM permission(s) to use this method. Results are filtered to only include datasets on which the caller has the `bigquery.datasets.get` permission.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-access_policy_version"><code>access_policy_version</code></a></td>
    <td>Creates a new empty dataset. # IAM Permissions Requires the `bigquery.datasets.create` permission on the project.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-access_policy_version"><code>access_policy_version</code></a>, <a href="#parameter-update_mode"><code>update_mode</code></a></td>
    <td>Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. This method supports RFC5789 patch semantics. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.datasets.update` on the dataset. - `bigquery.datasets.get` on the dataset.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-access_policy_version"><code>access_policy_version</code></a>, <a href="#parameter-update_mode"><code>update_mode</code></a></td>
    <td>Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. # IAM Permissions Requires the `bigquery.datasets.update` permission on the dataset.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-delete_contents"><code>delete_contents</code></a></td>
    <td>Deletes the dataset specified by the datasetId value. Before you can delete a dataset, you must delete all its tables, either manually or by specifying deleteContents. Immediately after deletion, you can create another dataset with the same name. # IAM Permissions Requires the `bigquery.datasets.delete` permission on the dataset.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-datasetId"><code>datasetId</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Undeletes a dataset which is within time travel window based on datasetId. If a time is specified, the dataset version deleted at that time is undeleted, else the last live version is undeleted. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.datasets.create` on the project. - `bigquery.datasets.get` on the dataset.</td>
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
<tr id="parameter-datasetId">
    <td><CopyableCode code="datasetId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-dataset_id">
    <td><CopyableCode code="dataset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetId)</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-access_policy_version">
    <td><CopyableCode code="access_policy_version" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: accessPolicyVersion)</td>
</tr>
<tr id="parameter-all">
    <td><CopyableCode code="all" /></td>
    <td><code>boolean</code></td>
    <td></td>
</tr>
<tr id="parameter-dataset_view">
    <td><CopyableCode code="dataset_view" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetView)</td>
</tr>
<tr id="parameter-delete_contents">
    <td><CopyableCode code="delete_contents" /></td>
    <td><code>boolean</code></td>
    <td> (wire: deleteContents)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-update_mode">
    <td><CopyableCode code="update_mode" /></td>
    <td><code>string</code></td>
    <td> (wire: updateMode)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns the dataset specified by datasetID. # IAM Permissions Requires the `bigquery.datasets.get` permission on the dataset.

```sql
SELECT
id,
access,
catalogSource,
creationTime,
datasetReference,
defaultCollation,
defaultEncryptionConfiguration,
defaultPartitionExpirationMs,
defaultRoundingMode,
defaultTableExpirationMs,
description,
etag,
externalCatalogDatasetOptions,
externalDatasetReference,
failoverReservationId,
friendlyName,
isCaseInsensitive,
kind,
labels,
lastModifiedTime,
linkedDatasetMetadata,
linkedDatasetSource,
location,
maxTimeTravelHours,
replicas,
resourceTags,
restrictions,
satisfiesPzi,
satisfiesPzs,
selfLink,
storageBillingModel,
tags,
type
FROM google.bigquery.datasets
WHERE dataset_id = '{{ dataset_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND access_policy_version = '{{ access_policy_version }}'
AND dataset_view = '{{ dataset_view }}'
;
```
</TabItem>
<TabItem value="list">

Lists all datasets in the specified project to which the user has been granted the READER dataset role. # IAM Permissions Requires no specific IAM permission(s) to use this method. Results are filtered to only include datasets on which the caller has the `bigquery.datasets.get` permission.

```sql
SELECT
id,
catalogSource,
datasetReference,
externalDatasetReference,
friendlyName,
kind,
labels,
location,
type
FROM google.bigquery.datasets
WHERE projectId = '{{ projectId }}' -- required
AND all = '{{ all }}'
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a new empty dataset. # IAM Permissions Requires the `bigquery.datasets.create` permission on the project.

```sql
INSERT INTO google.bigquery.datasets (
data__access,
data__datasetReference,
data__defaultCollation,
data__defaultEncryptionConfiguration,
data__defaultPartitionExpirationMs,
data__defaultRoundingMode,
data__defaultTableExpirationMs,
data__description,
data__externalCatalogDatasetOptions,
data__externalDatasetReference,
data__failoverReservationId,
data__friendlyName,
data__isCaseInsensitive,
data__labels,
data__linkedDatasetSource,
data__location,
data__maxTimeTravelHours,
data__replicas,
data__resourceTags,
data__storageBillingModel,
projectId,
access_policy_version
)
SELECT 
'{{ access }}',
'{{ datasetReference }}',
'{{ defaultCollation }}',
'{{ defaultEncryptionConfiguration }}',
'{{ defaultPartitionExpirationMs }}',
'{{ defaultRoundingMode }}',
'{{ defaultTableExpirationMs }}',
'{{ description }}',
'{{ externalCatalogDatasetOptions }}',
'{{ externalDatasetReference }}',
'{{ failoverReservationId }}',
'{{ friendlyName }}',
{{ isCaseInsensitive }},
'{{ labels }}',
'{{ linkedDatasetSource }}',
'{{ location }}',
'{{ maxTimeTravelHours }}',
'{{ replicas }}',
'{{ resourceTags }}',
'{{ storageBillingModel }}',
'{{ projectId }}',
'{{ access_policy_version }}'
RETURNING
id,
access,
catalogSource,
creationTime,
datasetReference,
defaultCollation,
defaultEncryptionConfiguration,
defaultPartitionExpirationMs,
defaultRoundingMode,
defaultTableExpirationMs,
description,
etag,
externalCatalogDatasetOptions,
externalDatasetReference,
failoverReservationId,
friendlyName,
isCaseInsensitive,
kind,
labels,
lastModifiedTime,
linkedDatasetMetadata,
linkedDatasetSource,
location,
maxTimeTravelHours,
replicas,
resourceTags,
restrictions,
satisfiesPzi,
satisfiesPzs,
selfLink,
storageBillingModel,
tags,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: datasets
  props:
    - name: projectId
      value: "{{ projectId }}"
      description: Required parameter for the datasets resource.
    - name: access
      description: |
        Optional. An array of objects that define dataset access for one or more entities. You can set this property when inserting or updating a dataset in order to control who is allowed to access the data. If unspecified at dataset creation time, BigQuery adds default dataset access for the following entities: access.specialGroup: projectReaders; access.role: READER; access.specialGroup: projectWriters; access.role: WRITER; access.specialGroup: projectOwners; access.role: OWNER; access.userByEmail: [dataset creator email]; access.role: OWNER; If you patch a dataset, then this field is overwritten by the patched dataset's access field. To add entities, you must supply the entire existing access array in addition to any new entities that you want to add.
      value:
        - condition:
            description: "{{ description }}"
            expression: "{{ expression }}"
            location: "{{ location }}"
            title: "{{ title }}"
          dataset:
            dataset:
              datasetId: "{{ datasetId }}"
              projectId: "{{ projectId }}"
            targetTypes:
              - "{{ targetTypes }}"
          domain: "{{ domain }}"
          groupByEmail: "{{ groupByEmail }}"
          iamMember: "{{ iamMember }}"
          role: "{{ role }}"
          routine:
            datasetId: "{{ datasetId }}"
            projectId: "{{ projectId }}"
            routineId: "{{ routineId }}"
          specialGroup: "{{ specialGroup }}"
          userByEmail: "{{ userByEmail }}"
          view:
            datasetId: "{{ datasetId }}"
            projectId: "{{ projectId }}"
            tableId: "{{ tableId }}"
    - name: datasetReference
      description: |
        Required. A reference that identifies the dataset.
      value:
        datasetId: "{{ datasetId }}"
        projectId: "{{ projectId }}"
    - name: defaultCollation
      value: "{{ defaultCollation }}"
      description: |
        Optional. Defines the default collation specification of future tables created in the dataset. If a table is created in this dataset without table-level default collation, then the table inherits the dataset default collation, which is applied to the string fields that do not have explicit collation specified. A change to this field affects only tables created afterwards, and does not alter the existing tables. The following values are supported: * 'und:ci': undetermined locale, case insensitive. * '': empty string. Default to case-sensitive behavior.
    - name: defaultEncryptionConfiguration
      description: |
        The default encryption key for all tables in the dataset. After this property is set, the encryption key of all newly-created tables in the dataset is set to this value unless the table creation request or query explicitly overrides the key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: defaultPartitionExpirationMs
      value: "{{ defaultPartitionExpirationMs }}"
      description: |
        This default partition expiration, expressed in milliseconds. When new time-partitioned tables are created in a dataset where this property is set, the table will inherit this value, propagated as the \`TimePartitioning.expirationMs\` property on the new table. If you set \`TimePartitioning.expirationMs\` explicitly when creating a table, the \`defaultPartitionExpirationMs\` of the containing dataset is ignored. When creating a partitioned table, if \`defaultPartitionExpirationMs\` is set, the \`defaultTableExpirationMs\` value is ignored and the table will not be inherit a table expiration deadline.
    - name: defaultRoundingMode
      value: "{{ defaultRoundingMode }}"
      description: |
        Optional. Defines the default rounding mode specification of new tables created within this dataset. During table creation, if this field is specified, the table within this dataset will inherit the default rounding mode of the dataset. Setting the default rounding mode on a table overrides this option. Existing tables in the dataset are unaffected. If columns are defined during that table creation, they will immediately inherit the table's default rounding mode, unless otherwise specified.
      valid_values: ['ROUNDING_MODE_UNSPECIFIED', 'ROUND_HALF_AWAY_FROM_ZERO', 'ROUND_HALF_EVEN']
    - name: defaultTableExpirationMs
      value: "{{ defaultTableExpirationMs }}"
      description: |
        Optional. The default lifetime of all tables in the dataset, in milliseconds. The minimum lifetime value is 3600000 milliseconds (one hour). To clear an existing default expiration with a PATCH request, set to 0. Once this property is set, all newly-created tables in the dataset will have an expirationTime property set to the creation time plus the value in this property, and changing the value will only affect new tables, not existing ones. When the expirationTime for a given table is reached, that table will be deleted automatically. If a table's expirationTime is modified or removed before the table expires, or if you provide an explicit expirationTime when creating a table, that value takes precedence over the default expiration time indicated by this property.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. A user-friendly description of the dataset.
    - name: externalCatalogDatasetOptions
      description: |
        Optional. Options defining open source compatible datasets living in the BigQuery catalog. Contains metadata of open source database, schema or namespace represented by the current dataset.
      value:
        defaultStorageLocationUri: "{{ defaultStorageLocationUri }}"
        parameters: "{{ parameters }}"
    - name: externalDatasetReference
      description: |
        Optional. Reference to a read-only external dataset defined in data catalogs outside of BigQuery. Filled out when the dataset type is EXTERNAL.
      value:
        connection: "{{ connection }}"
        externalSource: "{{ externalSource }}"
    - name: failoverReservationId
      value: "{{ failoverReservationId }}"
      description: |
        Optional. The failover reservation associated with the dataset in the regionless format. Example: .. To learn about about failover reservations see: https://docs.cloud.google.com/bigquery/docs/managed-disaster-recovery#overview
    - name: friendlyName
      value: "{{ friendlyName }}"
      description: |
        Optional. A descriptive name for the dataset.
    - name: isCaseInsensitive
      value: {{ isCaseInsensitive }}
      description: |
        Optional. TRUE if the dataset and its table names are case-insensitive, otherwise FALSE. By default, this is FALSE, which means the dataset and its table names are case-sensitive. This field does not affect routine references.
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels associated with this dataset. You can use these to organize and group your datasets. You can set this property when inserting or updating a dataset. See [Creating and Updating Dataset Labels](https://cloud.google.com/bigquery/docs/creating-managing-labels#creating_and_updating_dataset_labels) for more information.
    - name: linkedDatasetSource
      description: |
        Optional. The source dataset reference when the dataset is of type LINKED. For all other dataset types it is not set. This field cannot be updated once it is set. Any attempt to update this field using Update and Patch API Operations will be ignored.
      value:
        sourceDataset:
          datasetId: "{{ datasetId }}"
          projectId: "{{ projectId }}"
    - name: location
      value: "{{ location }}"
      description: |
        The geographic location where the dataset should reside. See https://cloud.google.com/bigquery/docs/locations for supported locations.
    - name: maxTimeTravelHours
      value: "{{ maxTimeTravelHours }}"
      description: |
        Optional. Defines the time travel window in hours. The value can be from 48 to 168 hours (2 to 7 days). The default value is 168 hours if this is not set.
    - name: replicas
      description: |
        Optional. The list of replicas in a cross region replicated or disaster recovery dataset.
      value:
        - backfillCompletionTime: "{{ backfillCompletionTime }}"
          creationTime: "{{ creationTime }}"
          failoverReservationUri: "{{ failoverReservationUri }}"
          id: "{{ id }}"
          location: "{{ location }}"
          primaryAssignmentCompletionTime: "{{ primaryAssignmentCompletionTime }}"
          primaryAssignmentTime: "{{ primaryAssignmentTime }}"
          replicaOptions:
            defaultKmsKeyName: "{{ defaultKmsKeyName }}"
          replicaState: "{{ replicaState }}"
    - name: resourceTags
      value: "{{ resourceTags }}"
      description: |
        Optional. The [tags](https://cloud.google.com/bigquery/docs/tags) attached to this dataset. Tag keys are globally unique. Tag key is expected to be in the namespaced format, for example "123456789012/environment" where 123456789012 is the ID of the parent organization or project resource for this tag key. Tag value is expected to be the short name, for example "Production". See [Tag definitions](https://cloud.google.com/iam/docs/tags-access-control#definitions) for more details.
    - name: storageBillingModel
      value: "{{ storageBillingModel }}"
      description: |
        Optional. Updates storage_billing_model for the dataset.
      valid_values: ['STORAGE_BILLING_MODEL_UNSPECIFIED', 'LOGICAL', 'PHYSICAL']
    - name: access_policy_version
      value: "{{ access_policy_version }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. This method supports RFC5789 patch semantics. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.datasets.update` on the dataset. - `bigquery.datasets.get` on the dataset.

```sql
UPDATE google.bigquery.datasets
SET 
data__access = '{{ access }}',
data__datasetReference = '{{ datasetReference }}',
data__defaultCollation = '{{ defaultCollation }}',
data__defaultEncryptionConfiguration = '{{ defaultEncryptionConfiguration }}',
data__defaultPartitionExpirationMs = '{{ defaultPartitionExpirationMs }}',
data__defaultRoundingMode = '{{ defaultRoundingMode }}',
data__defaultTableExpirationMs = '{{ defaultTableExpirationMs }}',
data__description = '{{ description }}',
data__externalCatalogDatasetOptions = '{{ externalCatalogDatasetOptions }}',
data__externalDatasetReference = '{{ externalDatasetReference }}',
data__failoverReservationId = '{{ failoverReservationId }}',
data__friendlyName = '{{ friendlyName }}',
data__isCaseInsensitive = {{ isCaseInsensitive }},
data__labels = '{{ labels }}',
data__linkedDatasetSource = '{{ linkedDatasetSource }}',
data__location = '{{ location }}',
data__maxTimeTravelHours = '{{ maxTimeTravelHours }}',
data__replicas = '{{ replicas }}',
data__resourceTags = '{{ resourceTags }}',
data__storageBillingModel = '{{ storageBillingModel }}'
WHERE 
dataset_id = '{{ dataset_id }}' --required
AND projectId = '{{ projectId }}' --required
AND access_policy_version = '{{ access_policy_version}}'
AND update_mode = '{{ update_mode}}'
RETURNING
id,
access,
catalogSource,
creationTime,
datasetReference,
defaultCollation,
defaultEncryptionConfiguration,
defaultPartitionExpirationMs,
defaultRoundingMode,
defaultTableExpirationMs,
description,
etag,
externalCatalogDatasetOptions,
externalDatasetReference,
failoverReservationId,
friendlyName,
isCaseInsensitive,
kind,
labels,
lastModifiedTime,
linkedDatasetMetadata,
linkedDatasetSource,
location,
maxTimeTravelHours,
replicas,
resourceTags,
restrictions,
satisfiesPzi,
satisfiesPzs,
selfLink,
storageBillingModel,
tags,
type;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates information in an existing dataset. The update method replaces the entire dataset resource, whereas the patch method only replaces fields that are provided in the submitted dataset resource. # IAM Permissions Requires the `bigquery.datasets.update` permission on the dataset.

```sql
REPLACE google.bigquery.datasets
SET 
data__access = '{{ access }}',
data__datasetReference = '{{ datasetReference }}',
data__defaultCollation = '{{ defaultCollation }}',
data__defaultEncryptionConfiguration = '{{ defaultEncryptionConfiguration }}',
data__defaultPartitionExpirationMs = '{{ defaultPartitionExpirationMs }}',
data__defaultRoundingMode = '{{ defaultRoundingMode }}',
data__defaultTableExpirationMs = '{{ defaultTableExpirationMs }}',
data__description = '{{ description }}',
data__externalCatalogDatasetOptions = '{{ externalCatalogDatasetOptions }}',
data__externalDatasetReference = '{{ externalDatasetReference }}',
data__failoverReservationId = '{{ failoverReservationId }}',
data__friendlyName = '{{ friendlyName }}',
data__isCaseInsensitive = {{ isCaseInsensitive }},
data__labels = '{{ labels }}',
data__linkedDatasetSource = '{{ linkedDatasetSource }}',
data__location = '{{ location }}',
data__maxTimeTravelHours = '{{ maxTimeTravelHours }}',
data__replicas = '{{ replicas }}',
data__resourceTags = '{{ resourceTags }}',
data__storageBillingModel = '{{ storageBillingModel }}'
WHERE 
dataset_id = '{{ dataset_id }}' --required
AND projectId = '{{ projectId }}' --required
AND access_policy_version = '{{ access_policy_version}}'
AND update_mode = '{{ update_mode}}'
RETURNING
id,
access,
catalogSource,
creationTime,
datasetReference,
defaultCollation,
defaultEncryptionConfiguration,
defaultPartitionExpirationMs,
defaultRoundingMode,
defaultTableExpirationMs,
description,
etag,
externalCatalogDatasetOptions,
externalDatasetReference,
failoverReservationId,
friendlyName,
isCaseInsensitive,
kind,
labels,
lastModifiedTime,
linkedDatasetMetadata,
linkedDatasetSource,
location,
maxTimeTravelHours,
replicas,
resourceTags,
restrictions,
satisfiesPzi,
satisfiesPzs,
selfLink,
storageBillingModel,
tags,
type;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes the dataset specified by the datasetId value. Before you can delete a dataset, you must delete all its tables, either manually or by specifying deleteContents. Immediately after deletion, you can create another dataset with the same name. # IAM Permissions Requires the `bigquery.datasets.delete` permission on the dataset.

```sql
DELETE FROM google.bigquery.datasets
WHERE dataset_id = '{{ dataset_id }}' --required
AND projectId = '{{ projectId }}' --required
AND delete_contents = '{{ delete_contents }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="undelete"
    values={[
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="undelete">

Undeletes a dataset which is within time travel window based on datasetId. If a time is specified, the dataset version deleted at that time is undeleted, else the last live version is undeleted. # IAM Permissions Requires the following IAM permission(s) to use this method: - `bigquery.datasets.create` on the project. - `bigquery.datasets.get` on the dataset.

```sql
EXEC google.bigquery.datasets.undelete 
@datasetId='{{ datasetId }}' --required, 
@projectId='{{ projectId }}' --required 
@@json=
'{
"deletionTime": "{{ deletionTime }}"
}'
;
```
</TabItem>
</Tabs>
